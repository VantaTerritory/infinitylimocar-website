import { isProduction, recaptchaHostnames, recaptchaMinScore, recaptchaSecret, recaptchaSiteKey } from "./env";

/** The action the browser passes to grecaptcha.execute (components/booking/recaptcha.ts). */
export const RECAPTCHA_ACTION = "quote_submit";

export type CaptchaResult =
  | { ok: true; skipped: boolean; score?: number }
  | { ok: false; reason: "not_configured" | "missing_token" | "rejected" | "unavailable" };

interface SiteVerify {
  success: boolean;
  score?: number;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

/**
 * reCAPTCHA v3 check against Google's siteverify endpoint.
 * - Production without keys: fails closed (`not_configured`).
 * - Development without the secret: explicit bypass (`skipped: true`).
 * - Google unreachable / timeout: `unavailable` (fails closed as well).
 */
export async function verifyRecaptcha(token: string): Promise<CaptchaResult> {
  const secret = recaptchaSecret();
  if (!secret || !recaptchaSiteKey()) {
    if (!isProduction()) return { ok: true, skipped: true };
    return { ok: false, reason: "not_configured" };
  }
  if (!token) return { ok: false, reason: "missing_token" };

  let data: SiteVerify;
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, reason: "unavailable" };
    data = (await res.json()) as SiteVerify;
  } catch {
    return { ok: false, reason: "unavailable" };
  }

  const hosts = recaptchaHostnames();
  const passed =
    data.success === true &&
    data.action === RECAPTCHA_ACTION &&
    typeof data.score === "number" &&
    data.score >= recaptchaMinScore() &&
    (!hosts.length || (data.hostname !== undefined && hosts.includes(data.hostname.toLowerCase())));
  if (!passed) {
    console.warn("[api/quote] recaptcha rejected", {
      success: data.success,
      score: data.score,
      action: data.action,
      hostname: data.hostname,
      errors: data["error-codes"],
    });
    return { ok: false, reason: "rejected" };
  }
  return { ok: true, skipped: false, score: data.score };
}
