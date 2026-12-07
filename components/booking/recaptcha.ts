/**
 * reCAPTCHA v3 in the browser: invisible, score based, no puzzle for the
 * customer. The script is loaded by QuoteForm (next/script) only on the quote
 * page; a token is requested right before each submit (tokens expire after
 * two minutes). Without NEXT_PUBLIC_RECAPTCHA_SITE_KEY nothing loads and no
 * token is sent: the server bypasses the check in development and refuses
 * in production.
 */
export const RECAPTCHA_SITE_KEY = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "").trim();
export const RECAPTCHA_ACTION = "quote_submit";
export const recaptchaScriptSrc = (key: string) => `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;

interface Grecaptcha {
  ready(cb: () => void): void;
  execute(key: string, opts: { action: string }): Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

/** Token for one submit, or "" when there is no key or Google did not answer in time. */
export async function getRecaptchaToken(timeoutMs = 8000): Promise<string> {
  if (!RECAPTCHA_SITE_KEY || typeof window === "undefined") return "";
  const deadline = Date.now() + timeoutMs;
  while (!window.grecaptcha?.execute && Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 100));
  }
  const g = window.grecaptcha;
  if (!g?.execute) return "";
  const token = new Promise<string>((resolve) => {
    g.ready(() => {
      g.execute(RECAPTCHA_SITE_KEY, { action: RECAPTCHA_ACTION }).then(resolve, () => resolve(""));
    });
  });
  const timeout = new Promise<string>((resolve) => setTimeout(() => resolve(""), Math.max(0, deadline - Date.now())));
  return Promise.race([token, timeout]);
}
