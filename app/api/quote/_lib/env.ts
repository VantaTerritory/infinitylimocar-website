/**
 * Server env for the quote endpoint. Names only here; values live in
 * `.env.local` (dev) and the Hostinger panel (prod). See .env.example and
 * docs/quote-backend.md.
 */
export const isProduction = () => process.env.NODE_ENV === "production";

const read = (name: string) => (process.env[name] ?? "").trim();
const list = (name: string) =>
  read(name)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export type EmailConfig =
  | { mode: "live"; apiKey: string; from: string; to: string[]; replyTo: string }
  /** Development without RESEND_API_KEY: nothing is sent, the request succeeds. */
  | { mode: "dry" }
  | { mode: "missing"; missing: string[] };

export function emailConfig(): EmailConfig {
  const apiKey = read("RESEND_API_KEY");
  const from = read("QUOTE_FROM_EMAIL");
  const to = list("QUOTE_TO_EMAIL");
  if (!apiKey && !isProduction()) return { mode: "dry" };
  const missing = [
    !apiKey && "RESEND_API_KEY",
    !from && "QUOTE_FROM_EMAIL",
    !to.length && "QUOTE_TO_EMAIL",
  ].filter((m): m is string => Boolean(m));
  if (missing.length) return { mode: "missing", missing };
  // Customer replies go to the office; QUOTE_REPLY_TO_EMAIL overrides.
  return { mode: "live", apiKey, from, to, replyTo: read("QUOTE_REPLY_TO_EMAIL") || to[0] };
}

export const recaptchaSecret = () => read("RECAPTCHA_SECRET_KEY");
export const recaptchaSiteKey = () => read("NEXT_PUBLIC_RECAPTCHA_SITE_KEY");
/** v3 score threshold (0.0 bot … 1.0 human). Google's suggested default is 0.5. */
export function recaptchaMinScore(): number {
  const n = Number(read("RECAPTCHA_MIN_SCORE"));
  return Number.isFinite(n) && n > 0 && n <= 1 ? n : 0.5;
}
/** Optional allow-list of hostnames the token must come from (comma separated). */
export const recaptchaHostnames = () => list("RECAPTCHA_ALLOWED_HOSTNAMES").map((h) => h.toLowerCase());
