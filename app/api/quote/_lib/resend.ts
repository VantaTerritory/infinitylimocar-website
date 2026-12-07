/**
 * Resend over plain HTTP (same choice as relier-website: one POST, no SDK).
 * `Idempotency-Key` makes a retried send of the same quote a no-op on
 * Resend's side for 24 h, so a client retry never mails the office twice.
 */
export class EmailError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

export interface EmailMessage {
  apiKey: string;
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  idempotencyKey: string;
}

export async function sendEmail(msg: EmailMessage): Promise<{ id: string }> {
  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${msg.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": msg.idempotencyKey,
      },
      body: JSON.stringify({
        from: msg.from,
        to: msg.to,
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
        ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (error) {
    const timeout = error instanceof Error && error.name === "TimeoutError";
    // A timeout does not prove the mail was not sent; the idempotency key
    // covers a retry either way.
    throw new EmailError(timeout ? "resend timeout" : "resend unreachable", 504);
  }
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    // Resend error messages can quote addresses: strip them before logging.
    throw new EmailError(`resend ${res.status}: ${body.replace(/[^\s@<>"']+@[^\s@<>"']+/g, "[email]").slice(0, 200)}`, res.status);
  }
  const data = (await res.json().catch(() => ({}))) as { id?: string };
  return { id: data.id ?? "" };
}
