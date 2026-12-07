import { displayWhen, reviewSections, type QuoteValues, type ReviewSection } from "@/lib/data/quote";
import { siteConfig } from "@/lib/site-config";

/** Subject lines and the two email bodies (office notification, customer
 *  confirmation). Every user value is escaped; headers lose line breaks. */

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const header = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

const FONT = "font-family:Arial,Helvetica,sans-serif";
const fullName = (v: QuoteValues) => [v.first_name, v.last_name].map((s) => s.trim()).filter(Boolean).join(" ");

function sectionsHtml(sections: ReviewSection[]) {
  return sections
    .map(
      (s) =>
        `<h3 style="${FONT};font-size:15px;margin:20px 0 6px;color:#15120f">${escapeHtml(s.title)}</h3>` +
        `<table cellpadding="6" cellspacing="0" style="${FONT};font-size:14px;border-collapse:collapse">` +
        s.rows
          .map(
            ([label, value]) =>
              `<tr><td style="color:#6e665b;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>` +
              `<td style="color:#15120f;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
          )
          .join("") +
        `</table>`
    )
    .join("");
}

const sectionsText = (sections: ReviewSection[]) =>
  sections.map((s) => [`${s.title.toUpperCase()}`, ...s.rows.map(([l, v]) => `${l}: ${v}`)].join("\n")).join("\n\n");

export interface Meta {
  reference: string;
  receivedAt: string;
  suspect: boolean;
}

export function officeEmail(v: QuoteValues, meta: Meta) {
  const sections = reviewSections(v);
  const subject = header(
    `${meta.suspect ? "[Possible spam] " : ""}Quote request ${meta.reference}: ${v.service_type} · ${displayWhen(v.pickup_date, v.pickup_time)} · ${fullName(v)}`
  );
  const footer = `Reference ${meta.reference} · received ${meta.receivedAt} · ${siteConfig.url}/get-a-quote/`;
  const html =
    `<div style="${FONT};color:#15120f">` +
    `<h2 style="${FONT};font-size:18px;margin:0 0 4px">New quote request ${escapeHtml(meta.reference)}</h2>` +
    `<p style="${FONT};font-size:14px;margin:0;color:#6e665b">Reply to this email to answer the customer directly.</p>` +
    sectionsHtml(sections) +
    `<p style="${FONT};font-size:12px;color:#6e665b;margin-top:24px">${escapeHtml(footer)}</p></div>`;
  const text = `New quote request ${meta.reference}\n\n${sectionsText(sections)}\n\n${footer}`;
  return { subject, html, text };
}

/** Customer copy: trip only (no contact block), next steps, office phone. */
export function customerEmail(v: QuoteValues, meta: Meta) {
  const sections = reviewSections(v).filter((s) => s.title !== "Contact");
  const { name, phone } = siteConfig;
  const subject = header(`We received your quote request (${meta.reference})`);
  const steps = [
    "We review your trip: route, timing, passengers and luggage.",
    "We contact you to confirm vehicle availability, flight details and your quote.",
    "Your trip is reserved only once you approve the quote and we confirm it.",
  ];
  const greeting = v.first_name.trim() ? `Hello ${v.first_name.trim()},` : "Hello,";
  const html =
    `<div style="${FONT};color:#15120f">` +
    `<p style="${FONT};font-size:15px">${escapeHtml(greeting)}</p>` +
    `<p style="${FONT};font-size:15px">Thank you for your quote request. Our team will review your trip and reply shortly. ` +
    `<strong>This is not a confirmed reservation</strong> and no payment has been collected.</p>` +
    `<p style="${FONT};font-size:14px;color:#6e665b">Reference: <strong style="color:#15120f">${escapeHtml(meta.reference)}</strong></p>` +
    sectionsHtml(sections) +
    `<h3 style="${FONT};font-size:15px;margin:24px 0 6px">What happens next</h3><ol style="${FONT};font-size:14px;padding-left:20px">` +
    steps.map((s) => `<li style="margin-bottom:6px">${escapeHtml(s)}</li>`).join("") +
    `</ol><p style="${FONT};font-size:15px">Need to change something or travelling soon? Call us at ` +
    `<a href="tel:${phone.tel}" style="color:#15120f;font-weight:bold">${escapeHtml(phone.display)}</a> or reply to this email.</p>` +
    `<p style="${FONT};font-size:14px;color:#6e665b">${escapeHtml(name)}</p></div>`;
  const text =
    `${greeting}\n\nThank you for your quote request. Our team will review your trip and reply shortly. ` +
    `This is not a confirmed reservation and no payment has been collected.\n\nReference: ${meta.reference}\n\n` +
    `${sectionsText(sections)}\n\nWHAT HAPPENS NEXT\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n` +
    `Need to change something or travelling soon? Call us at ${phone.display} or reply to this email.\n\n${name}`;
  return { subject, html, text };
}
