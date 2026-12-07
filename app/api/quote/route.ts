import { NextResponse } from "next/server";
import { parseUntrustedPayload, validateQuote, type QuoteErrors } from "@/lib/data/quote";
import { emailConfig, isProduction } from "./_lib/env";
import { verifyRecaptcha } from "./_lib/recaptcha";
import { EmailError, sendEmail } from "./_lib/resend";
import { customerEmail, officeEmail } from "./_lib/templates";

/**
 * POST /api/quote/  — the only form endpoint of the site (contract in
 * docs/quote-backend.md).
 *
 * Request  { submissionId, recaptchaToken?, referral?, quote: QuotePayload }
 * Success  200 { ok: true, reference, confirmationSent, delivered }
 * Failure  4xx/5xx { ok: false, message, fields? }
 *
 * Order: size/JSON → duplicate check (same submissionId) → validation →
 * rate limit → reCAPTCHA → office email (must succeed) → customer email
 * (best effort). Nothing here logs contact data.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Body = { ok: true; reference: string; confirmationSent: boolean; delivered: boolean } | { ok: false; message: string; fields?: QuoteErrors };
type Outcome = { status: number; body: Body };

const fail = (status: number, message: string, fields?: QuoteErrors): Outcome => ({ status, body: { ok: false, message, ...(fields ? { fields } : {}) } });
const reply = ({ status, body }: Outcome) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const MSG = {
  unavailable: "Online quote requests are temporarily unavailable.",
  verify: "We could not verify this request automatically. Please try again in a moment.",
  send: "We could not send your request.",
  fields: "Please check the highlighted fields.",
  bad: "We could not read your request. Please reload the page and try again.",
  busy: "Too many requests from this connection. Please wait a few minutes and try again.",
};

// ─── Limits ──────────────────────────────────────────────────
// Module memory = per Node.js process. Hostinger runs one process per app, so
// this is effectively global; on a multi-instance host move it to a store.

const MAX_BODY_BYTES = 32 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;
/** Grace on "pickup must be in the future" for slow submits. */
const SUBMIT_GRACE_MS = 15 * 60 * 1000;
const DEDUP_TTL_MS = 30 * 60 * 1000;

const hits = new Map<string, number[]>();
/** submissionId → finished success (replayed to retries) */
const done = new Map<string, { at: number; outcome: Outcome }>();
/** submissionId → request in progress (a double click waits for the first) */
const inflight = new Map<string, Promise<Outcome>>();

function clientIp(req: Request) {
  // Last X-Forwarded-For hop is the one the nearest proxy added; the first
  // can be forged by the client.
  const fwd = req.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  if (fwd?.length) return fwd[fwd.length - 1];
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_MAX;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  return limited;
}

function prune(now: number) {
  for (const [k, v] of done) if (now - v.at > DEDUP_TTL_MS) done.delete(k);
}

async function readBody(req: Request): Promise<string | null> {
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done: end, value } = await reader.read();
    if (end) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/** Stable per submission, so a retry shows the same reference. */
const referenceOf = (id: string) => `ILC-${id.replace(/[^a-z0-9]/gi, "").slice(0, 8).toUpperCase()}`;

// ─── Handler ─────────────────────────────────────────────────

export async function POST(req: Request) {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return reply(fail(415, MSG.bad));
  const raw = await readBody(req);
  if (raw === null) return reply(fail(413, MSG.bad));

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(fail(400, MSG.bad));
  }

  const submissionId = typeof body.submissionId === "string" ? body.submissionId : "";
  if (!/^[A-Za-z0-9-]{16,64}$/.test(submissionId)) return reply(fail(400, MSG.bad));

  const now = Date.now();
  prune(now);
  const finished = done.get(submissionId);
  if (finished) return reply(finished.outcome);
  const running = inflight.get(submissionId);
  if (running) return reply(await running);

  const work = handle(body, submissionId, clientIp(req), now).catch((error: unknown) => {
    console.error("[api/quote] unexpected", error instanceof Error ? error.name : "unknown");
    return fail(500, MSG.send);
  });
  inflight.set(submissionId, work);
  try {
    const outcome = await work;
    if (outcome.body.ok) done.set(submissionId, { at: Date.now(), outcome });
    return reply(outcome);
  } finally {
    inflight.delete(submissionId);
  }
}

async function handle(body: Record<string, unknown>, submissionId: string, ip: string, now: number): Promise<Outcome> {
  const { values, errors: shapeErrors } = parseUntrustedPayload(body.quote);
  const errors = { ...validateQuote(values, now - SUBMIT_GRACE_MS), ...shapeErrors };
  if (Object.keys(errors).length) return fail(400, MSG.fields, errors);

  // Counted only for valid, new submissions (fixing a typo is not abuse;
  // retries of the same id were answered above).
  if (rateLimited(ip, now)) return fail(429, MSG.busy);

  const captcha = await verifyRecaptcha(typeof body.recaptchaToken === "string" ? body.recaptchaToken.slice(0, 4000) : "");
  if (!captcha.ok) {
    if (captcha.reason === "not_configured") console.error("[api/quote] reCAPTCHA keys missing in production: RECAPTCHA_SECRET_KEY / NEXT_PUBLIC_RECAPTCHA_SITE_KEY");
    return captcha.reason === "not_configured" || captcha.reason === "unavailable" ? fail(503, MSG.unavailable) : fail(403, MSG.verify);
  }
  if (captcha.skipped) console.warn("[api/quote] reCAPTCHA bypassed (development, no keys)");

  // Honeypot: delivered to the office flagged (autofill can reach hidden
  // fields; a lost lead costs more than a spam email), no customer copy.
  const suspect = typeof body.referral === "string" && body.referral.trim() !== "";
  const reference = referenceOf(submissionId);
  const meta = { reference, receivedAt: new Date(now).toISOString(), suspect };

  const config = emailConfig();
  if (config.mode === "missing") {
    console.error("[api/quote] email not configured, missing:", config.missing.join(", "));
    return fail(503, MSG.unavailable);
  }
  if (config.mode === "dry") {
    // Development only (isProduction() is false here): nothing is mailed.
    console.info("[api/quote] DRY RUN, no RESEND_API_KEY: nothing sent", { reference, service: values.service_type });
    return { status: 200, body: { ok: true, reference, confirmationSent: false, delivered: false } };
  }

  try {
    await sendEmail({
      apiKey: config.apiKey,
      from: config.from,
      to: config.to,
      replyTo: values.email,
      idempotencyKey: `quote-${submissionId}-office`,
      ...officeEmail(values, meta),
    });
  } catch (error) {
    logSendError("office", error);
    return fail(502, MSG.send);
  }

  let confirmationSent = false;
  if (!suspect) {
    try {
      await sendEmail({
        apiKey: config.apiKey,
        from: config.from,
        to: [values.email],
        replyTo: config.replyTo,
        idempotencyKey: `quote-${submissionId}-customer`,
        ...customerEmail(values, meta),
      });
      confirmationSent = true;
    } catch (error) {
      // The office has the lead: the request still succeeds.
      logSendError("customer", error);
    }
  }

  console.info("[api/quote] sent", { reference, service: values.service_type, confirmationSent, suspect, production: isProduction() });
  return { status: 200, body: { ok: true, reference, confirmationSent, delivered: true } };
}

function logSendError(which: "office" | "customer", error: unknown) {
  const status = error instanceof EmailError ? error.status : 0;
  const reason = error instanceof Error ? error.message.slice(0, 200) : "unknown";
  console.error(`[api/quote] ${which} email failed`, { status, reason });
}
