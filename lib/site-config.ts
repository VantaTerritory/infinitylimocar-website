/* ============================================================
   SINGLE SOURCE OF TRUTH: business facts & shared copy.
   Edit here; the whole site reads from this file.
   Page-level SEO (titles/descriptions) lives in lib/seo/pages.ts.
   ============================================================ */

/** One review figure across the site: Google, checked 17-dec-2026 (Places API). */
const GOOGLE_REVIEWS = { rating: "5.0", count: 299 } as const;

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

  // CTA copy by context (client feedback 4-dec: "Get a quote" repeated too
  // often). "Get a quote" stays only on the global nav button; each screen
  // keeps one evident primary CTA with a label that fits its context.
  cta: {
    quote: "Get a quote",
    quoteShort: "Get a quote",
    plan: "Plan your trip",
    pricing: "Request pricing",
    availability: "Check availability",
    match: "Match my vehicle",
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

  // Logo strip on the home ("Members", components/sections/home/Memberships).
  // Same set the live site showed as "Our Partners"; its files are gone from
  // the server, so these are the official logos (redesign uploads + each
  // organization's site). `href` = the organization's official site (checked
  // with curl on 4-dec-2026). The full list of 18 memberships, in Hamid's four
  // groups, lives in lib/content/company.ts (MEMBERSHIPS).
  // Pending from the client: SWaM certified logo (only downloadable from
  // their SBSD account) and official logos for the other 12 memberships.
  // public/images/memberships/us-small-business-chamber.webp exists but that
  // organization is not in Hamid's list, so it is not shown.
  memberships: [
    { short: "NLA", label: "National Limousine Association · Ride Responsibly", logo: "/images/memberships/nla-ride-responsibly.webp", width: 444, height: 200, href: "https://www.limo.org/" },
    { short: "GBTA", label: "Global Business Travel Association", logo: "/images/memberships/gbta.webp", width: 814, height: 200, href: "https://www.gbta.org/" },
    { short: "CTANJ", label: "Chauffeured Transportation Association of New Jersey", logo: "/images/memberships/ctanj.webp", width: 400, height: 200, href: "https://ctanj.org/" },
    { short: "VLA", label: "Virginia Limousine Association", logo: "/images/memberships/vla.webp", width: 202, height: 200, href: "https://virginialimousineassociation.org/" },
    { short: "MLA", label: "Maryland Livery Association", logo: "/images/memberships/mla.webp", width: 206, height: 200, href: "https://marylandliveryassociation.org/" },
    { short: "PAX", label: "PAX Chauffeur Training", logo: "/images/memberships/pax.svg", width: 221, height: 221, href: "https://paxtraining.com/" },
    // Feedback 17-dec. Official files from hawdc.com and dcwaca.org (largest
    // published: HAWDC 200 px, no vector). BBB is not here on purpose: Infinity
    // is rated A+ but NOT BBB Accredited, and BBB only lets accredited
    // businesses use its seal/name as a mark (bbb.org/hyperlinking).
    { short: "HAWDC", label: "Hotel Association of Washington, DC", logo: "/images/memberships/hawdc.webp", width: 200, height: 200, href: "https://hawdc.com/about-us/allied-members/" },
    { short: "WACA", label: "Washington Area Concierge Association", logo: "/images/memberships/waca.webp", width: 200, height: 200, href: "https://www.dcwaca.org/" },
  ],

  // Operating authority (Intake, question 1.2). MWAA: no permit number given
  // by the client or on the live site, so it is listed without one.
  credentials: {
    usdot: "3071239",
    fmcsaMc: "MC-61190-C",
    wmatc: "2932",
    virginiaDmv: "1101",
    /** Structured, for the home "Operating authority" tiles. No official
     *  logos are used for regulators: they render as type. `href` = the
     *  issuing agency (USDOT: the public FMCSA carrier snapshot). */
    authorities: [
      { short: "USDOT", value: "3071239", name: "U.S. Department of Transportation", href: "https://safer.fmcsa.dot.gov/query.asp?query_param=USDOT&query_string=3071239&query_type=queryCarrierSnapshot" },
      { short: "FMCSA", value: "MC-61190-C", name: "Federal Motor Carrier Safety Administration", href: "https://www.fmcsa.dot.gov/" },
      { short: "WMATC", value: "No. 2932", name: "Washington Metropolitan Area Transit Commission", href: "https://www.wmatc.gov/" },
      { short: "Virginia DMV", value: "#1101", name: "Virginia DMV Operating Authority", href: "https://www.dmv.virginia.gov/" },
      { short: "MWAA", value: "Permitted", name: "Metropolitan Washington Airports Authority", href: "https://www.mwaa.com/" },
    ],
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
    pinterest: "https://www.pinterest.com/infinitylimocar/",
    x: "https://x.com/infinitylimocar",
    // TikTok pending from the client (no @infinitylimocar account exists).
    // The icon shows once set. YouTube checked 17-dec-2026 (channel lists the
    // office phone and infinitylimocar.com).
    tiktok: "",
    youtube: "https://www.youtube.com/@infinitylimocar",
    // Main business line on WhatsApp. Confirm the number is on WhatsApp.
    whatsapp: "https://wa.me/17033106160",
  },

  reviews: {
    googleRating: GOOGLE_REVIEWS.rating,
    googleCount: GOOGLE_REVIEWS.count,
    google: "https://www.google.com/maps/place/Infinity+Limo+Car/data=!4m2!3m1!1s0x0:0xdf2ba726ad0c5f1d",
    yelp: "https://www.yelp.com/biz/infinity-limo-car-springfield-4",
    // Linked from the live WordPress footer (ported 7 Dec 2026).
    tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g28970-d10272257-Reviews-Infinity_Limo_Car-Washington_DC_District_of_Columbia.html",
  },
} as const;

export type SiteConfig = typeof siteConfig;
