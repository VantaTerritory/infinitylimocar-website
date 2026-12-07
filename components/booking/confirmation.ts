import { displayWhen, type QuoteValues } from "@/lib/data/quote";

/**
 * Hand-off from the form to /thank-you/: a short trip summary kept in this
 * tab's sessionStorage (never in the URL, never sent anywhere). /thank-you/
 * without it shows the generic page.
 */
const KEY = "ilc:quote-confirmation";

export interface QuoteConfirmationData {
  reference: string;
  confirmationSent: boolean;
  rows: [label: string, value: string][];
}

export function saveConfirmation(v: QuoteValues, reference: string, confirmationSent: boolean) {
  const rows: [string, string][] = [
    ["Service", v.service_type],
    ["Pickup date & time", displayWhen(v.pickup_date, v.pickup_time)],
    ["Pickup", v.pickup],
    ["Drop-off", v.dropoff],
    ["Vehicle", v.vehicle_category],
    ["Passengers", v.passengers],
  ];
  const data: QuoteConfirmationData = { reference, confirmationSent, rows: rows.filter(([, value]) => value.trim()) };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Private mode / storage full: the generic thank-you page still works.
  }
}

export function readConfirmation(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function parseConfirmation(raw: string | null): QuoteConfirmationData | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as QuoteConfirmationData;
    return typeof data.reference === "string" && Array.isArray(data.rows) ? data : null;
  } catch {
    return null;
  }
}

/** Conversion guard: one `quote_form_submitted` per submission, even across
 *  back/forward or a remount of the form. */
const SENT_KEY = "ilc:quote-tracked";
export function markTracked(id: string): boolean {
  try {
    const list = JSON.parse(sessionStorage.getItem(SENT_KEY) ?? "[]") as string[];
    if (list.includes(id)) return false;
    sessionStorage.setItem(SENT_KEY, JSON.stringify([...list, id].slice(-20)));
  } catch {
    // Storage unavailable: the in-memory guard in QuoteForm still applies.
  }
  return true;
}
