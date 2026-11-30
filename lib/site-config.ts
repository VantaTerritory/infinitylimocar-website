/* ============================================================
   SINGLE SOURCE OF TRUTH: business facts & shared copy.
   Edit here; the whole site reads from this file.
   Page-level SEO (titles/descriptions) lives in lib/seo/pages.ts.
   ============================================================ */

/** One review figure across the site: Google, checked 27-nov-2026. */
const GOOGLE_REVIEWS = { rating: "5.0", count: 297 } as const;

export const siteConfig = {
  name: "Infinity Limo Car",
  legalName: "Infinity LLC dba Infinity Limo Car",
  url: "https://infinitylimocar.com",
  locale: "en_US",

  phone: {
    display: "703-310-6160",
    tel: "+17033106160",
  },
  tollFree: { display: "866-844-5333", tel: "+18668445333" },
  email: "admin@infinitylimocar.com",
  hours: "24/7",
  address: {
    street: "7830 Backlick Rd, Suite B2B",
    city: "Springfield",
    region: "VA",
    postalCode: "22150",
    country: "US",
  },

  serviceArea: "Washington DC · Nationwide · Worldwide",

  cta: {
    quote: "Get a quote",
    quoteShort: "Get a quote",
    call: "Call 703-310-6160",
  },

  // Home/About stats: only figures the client has confirmed. Fleet size and
  // "200+ corporate partners" stay out until AD confirms them with the client.
  stats: [
    { value: "13+", label: "Years in DC, Virginia & Maryland" },
    { value: GOOGLE_REVIEWS.rating, label: "Google rating" },
    { value: String(GOOGLE_REVIEWS.count), label: "Google reviews" },
    { value: "24/7", label: "Office, replies in minutes" },
  ],

  // Logo strip on the home ("Member of"). Same set the live site showed as
  // "Our Partners"; its files are gone from the server, so these are the
  // official logos (redesign uploads + each organization's site).
  // Pending from the client: SWaM certified logo (only downloadable from
  // their SBSD account).
  memberships: [
    { short: "NLA", label: "National Limousine Association · Ride Responsibly", logo: "/images/memberships/nla-ride-responsibly.webp", width: 444, height: 200 },
    { short: "GBTA", label: "Global Business Travel Association", logo: "/images/memberships/gbta.webp", width: 814, height: 200 },
    { short: "CTANJ", label: "Chauffeured Transportation Association of New Jersey", logo: "/images/memberships/ctanj.webp", width: 400, height: 200 },
    { short: "VLA", label: "Virginia Limousine Association", logo: "/images/memberships/vla.webp", width: 202, height: 200 },
    { short: "MLA", label: "Maryland Livery Association", logo: "/images/memberships/mla.webp", width: 206, height: 200 },
    { short: "PAX", label: "PAX Chauffeur Training", logo: "/images/memberships/pax.svg", width: 221, height: 221 },
  ],

  // Operating authority (Intake, question 1.2). MWAA: no permit number given
  // by the client or on the live site, so it is listed without one.
  credentials: {
    usdot: "3071239",
    fmcsaMc: "MC-61190-C",
    wmatc: "2932",
    virginiaDmv: "1101",
    /** Display order for one-line credential strips. */
    list: [
      "USDOT 3071239",
      "FMCSA MC-61190-C",
      "WMATC No. 2932",
      "Virginia DMV Operating Authority #1101",
      "MWAA permitted",
    ],
  },

  social: {
    facebook: "https://www.facebook.com/infinitylimocar",
    instagram: "https://www.instagram.com/infinitylimocar",
    pinterest: "https://www.pinterest.com/infinitylimocar",
    x: "https://x.com/infinitylimocar",
  },

  reviews: {
    googleRating: GOOGLE_REVIEWS.rating,
    googleCount: GOOGLE_REVIEWS.count,
    google: "https://www.google.com/maps/place/Infinity+Limo+Car/data=!4m2!3m1!1s0x0:0xdf2ba726ad0c5f1d",
    yelp: "https://www.yelp.com/biz/infinity-limo-car-springfield-4",
  },
} as const;

export type SiteConfig = typeof siteConfig;
