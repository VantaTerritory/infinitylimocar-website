import { siteConfig } from "@/lib/site-config";
import ALL_REVIEWS from "./reviews.json";

/**
 * Google reviews (5★) pulled from the live site's Endorsal widgets: 101
 * after removing one that was about another company. Full list in
 * reviews.json (testimonials page, ReviewQuote lookups).
 * Avatars are not stored (third-party CDN).
 *
 * The Endorsal export has author and text only. `rating`, `publishTime` and
 * `url` are filled by scripts/sync-google-reviews.mjs (Places API (New))
 * once GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID exist; until then cards show
 * 5 stars (every exported review is 5★) and no date. Never add a review by
 * hand.
 */
export interface Review {
  author: string;
  text: string;
  /** 1 to 5; undefined = 5 (Endorsal export, all 5★). */
  rating?: number;
  /** ISO 8601, from Places API `publishTime`. */
  publishTime?: string;
  /** Link to this review on Google Maps (Places API `googleMapsUri`). */
  url?: string;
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

export const REVIEWS: Review[] = (ALL_REVIEWS as Review[]).map((r) => ({ ...r, text: scrub(r.text) }));

/** Always the Google figure from site-config (one number across the site). */
export const REVIEW_SUMMARY = {
  rating: siteConfig.reviews.googleRating,
  count: String(siteConfig.reviews.googleCount),
  source: "Google",
};

/** Topic words per kind of page, matched against the page title. */
const TOPICS: readonly [RegExp, RegExp][] = [
  [/wine|winer|vineyard/i, /wine|winer|vineyard|tasting/i],
  [/airport|dca|iad|bwi|dulles|reagan|aviation|fbo/i, /airport|flight|dulles|reagan|bwi|dca|iad|terminal|landed|baggage/i],
  [/wedding/i, /wedding|bride|groom|ceremony/i],
  [/prom|homecoming/i, /prom|homecoming|kids|daughter|son/i],
  [/funeral|arlington|cemetery/i, /funeral|arlington|memorial|service for|family/i],
  [/corporate|executive|roadshow|employee|business|meeting|convention|conference/i, /business|corporate|client|meeting|executive|conference|team|company/i],
  [/group|charter|bus|shuttle|sprinter|event|sport/i, /group|bus|sprinter|van|people|event|game|concert|party/i],
  [/tour|city/i, /tour|monument|sights|city/i],
  [/hourly|directed/i, /hours|day|schedule|stops|waited|wait/i],
];

/**
 * Short reviews that fit a page (topic words from its title), excluding the
 * ones already shown. Deterministic; falls back to the shortest general
 * reviews so the block is never half empty.
 */
export function relatedReviews(title: string, exclude: readonly string[], count = 2, maxLength = 340): Review[] {
  const pool = REVIEWS.filter((r) => !exclude.includes(r.author) && r.text.length >= 60 && r.text.length <= maxLength && !r.text.includes("[our chauffeur]"));
  const words = TOPICS.filter(([page]) => page.test(title)).map(([, review]) => review);
  const score = (r: Review) => words.reduce((n, re) => n + (re.test(r.text) ? 1 : 0), 0);
  return [...pool]
    .map((r, i) => ({ r, i, s: score(r) }))
    .sort((a, b) => b.s - a.s || a.r.text.length - b.r.text.length || a.i - b.i)
    .slice(0, count)
    .map(({ r }) => r);
}
