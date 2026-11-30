import { siteConfig } from "@/lib/site-config";
import ALL_REVIEWS from "./reviews.json";

/**
 * Google reviews (5★) pulled from the live site's Endorsal widgets: 101
 * after removing one that was about another company. Full list in
 * reviews.json (testimonials page, ReviewQuote lookups).
 * Avatars are not stored (third-party CDN).
 */
export interface Review {
  author: string;
  text: string;
}

/**
 * Chauffeur (and owner) first names named inside the reviews. The client has
 * not approved publishing them (feedback 27-nov, p. 3), so they render as
 * "[our chauffeur]". Remove a name from this list once the client OKs it.
 */
const CHAUFFEUR_NAMES = [
  "Luis", "Tony", "Irfan", "Ifran", "Juan", "Jesus", "Ron", "Ben", "Kevin", "Mauricio", "Hamid",
  "Atif", "Ahmed", "Sean", "Abdul", "Milosh", "Glenston", "Adrian", "Max", "Xavier", "Dan",
  "Daniel", "Ari", "Ozuna",
];
const NAME_RE = new RegExp(`\\b(?:${CHAUFFEUR_NAMES.join("|")})(?:\\s+Ozuna)?\\b`, "g");

const scrub = (text: string) => text.replace(NAME_RE, "[our chauffeur]");

export const REVIEWS: Review[] = ALL_REVIEWS.map((r) => ({ ...r, text: scrub(r.text) }));

/** Always the Google figure from site-config (one number across the site). */
export const REVIEW_SUMMARY = {
  rating: siteConfig.reviews.googleRating,
  count: String(siteConfig.reviews.googleCount),
  source: "Google",
};
