/** Blog URLs only (no post bodies), safe to import from client components
 *  such as the Nav. Kept in step with posts.ts: lib/content/blog/index.ts
 *  throws at build time if the two lists differ. */
export const BLOG_SLUGS = [
  "avoiding-limo-service-mistakes",
  "best-practices-for-scheduling-airport-transportation-in-advance",
  "selecting-right-car-service-washington-dc",
  "black-car-service-washington-dc-worth-splurge",
  "true-expenses-limo-service-washington-dc",
  "choosing-limo-service-washington-dc-special-events",
  "why-infinity-limo-car-is-your-best-choice-for-corporate-travel-services-in-dc",
  "experience-luxury-the-ultimate-guide-to-wedding-transportation-with-infinity-limo-car",
  "top-10-reasons-to-choose-infinity-limo-car-for-your-airport-transportation-in-washington-dc",
] as const;

/** Paths without trailing slash, as the Nav compares them: /blog + every post. */
export const BLOG_NAV_PATHS = ["/blog", ...BLOG_SLUGS.map((s) => `/${s}`)];
