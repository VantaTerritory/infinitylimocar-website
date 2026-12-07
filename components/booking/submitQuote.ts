import type { QuoteErrors, QuotePayload } from "@/lib/data/quote";
import { getRecaptchaToken } from "./recaptcha";

export type SubmitResult =
  | { ok: true; reference: string; confirmationSent: boolean }
  | { ok: false; message: string; fields?: QuoteErrors };

const TIMEOUT_MS = 25_000;

/**
 * POSTs the quote to /api/quote/ (contract: docs/quote-backend.md).
 * `submissionId` must stay the same when the person retries the same
 * request: the server and Resend use it to drop duplicates. Never throws.
 */
export async function submitQuote(payload: QuotePayload, submissionId: string, honeypot = ""): Promise<SubmitResult> {
  const recaptchaToken = await getRecaptchaToken();
  let res: Response;
  try {
    res = await fetch("/api/quote/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ submissionId, recaptchaToken, referral: honeypot, quote: payload }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      // The request may still have gone through: a retry with the same id is safe.
      return { ok: false, message: "We did not get a confirmation in time. Your request may have been received; wait a minute before trying again." };
    }
    return { ok: false, message: "We could not reach our server. Check your connection and try again." };
  }

  const data = (await res.json().catch(() => null)) as
    | { ok?: boolean; reference?: string; confirmationSent?: boolean; message?: string; fields?: QuoteErrors }
    | null;
  if (res.ok && data?.ok === true && typeof data.reference === "string") {
    return { ok: true, reference: data.reference, confirmationSent: data.confirmationSent === true };
  }
  return {
    ok: false,
    message: typeof data?.message === "string" && data.message ? data.message : "We could not send your request.",
    fields: data?.fields && typeof data.fields === "object" ? data.fields : undefined,
  };
}
