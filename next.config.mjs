// @ts-check

/**
 * Plain .mjs on purpose, not .ts (same rule as drkalsow-website / relier-website):
 * Hostinger's Node host runs glibc 2.17, the native SWC binary does not load
 * there and the WASM fallback cannot transpile a TypeScript config. For the same
 * reason `npm run build` uses `--webpack` (Turbopack has no WASM fallback).
 */

/**
 * Legacy URLs of the live WordPress site that this build does not reproduce.
 * Slugs that still exist here need no redirect (they were kept on purpose).
 * City pages: interim permanent redirects to the state hub until Tupac's
 * redirect map arrives (or the city template is built and the slugs return).
 * Pending: the blog posts.
 */
const VIRGINIA_CITIES = ["arlington", "alexandria", "mclean", "reston", "fairfax", "centreville", "ashburn", "quantico", "triangle"];
const MARYLAND_CITIES = [
  "bethesda",
  "hyattsville",
  "crofton",
  "kensington",
  "annapolis",
  "rockville",
  "bowie",
  "gaithersburg",
  "laurel",
  "silver-spring",
  "clinton",
  "north-potomac",
];

const CITY_REDIRECTS = [
  ...VIRGINIA_CITIES.map((city) => ({
    source: `/limo-and-black-car-service-in-${city}-virginia`,
    destination: "/areas/limousine-and-car-service-in-virginia/",
  })),
  ...MARYLAND_CITIES.map((city) => ({
    source: `/limo-and-black-car-service-in-${city}-maryland`,
    destination: "/maryland-chauffeured-transportation/",
  })),
];

const LEGACY_REDIRECTS = [
  ...CITY_REDIRECTS,
  { source: "/book-now", destination: "/get-a-quote/" },
  { source: "/booking", destination: "/get-a-quote/" },
  { source: "/request-a-quote-test", destination: "/get-a-quote/" },
  { source: "/fleet-2", destination: "/fleet/" },
  // WordPress archives (audit 7 Dec 2026): the 9 categories and the author
  // page have no counterpart; their posts live on at the same URLs.
  { source: "/category/:slug*", destination: "/blog/" },
  { source: "/author/:slug*", destination: "/about-us/" },
  // Shortcuts the WordPress redirects today.
  { source: "/about", destination: "/about-us/" },
  { source: "/book", destination: "/get-a-quote/" },
  // RSS feeds (sitewide and per post) and WordPress sitemaps (Search Console
  // has /sitemaps.xml submitted).
  { source: "/feed", destination: "/blog/" },
  { source: "/:path*/feed", destination: "/:path*/" },
  { source: "/sitemaps.xml", destination: "/sitemap.xml" },
  { source: "/sitemap_index.xml", destination: "/sitemap.xml" },
  { source: "/wp-sitemap.xml", destination: "/sitemap.xml" },
  { source: "/:name(post|page|category|e-floating-buttons)-sitemap:n(\\d*).xml", destination: "/sitemap.xml" },
  { source: "/author.xml", destination: "/sitemap.xml" },
];

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), usb=(), browsing-topics=()" },
];

const MEDIA_CACHE = {
  key: "Cache-Control",
  value: "public, max-age=2592000, stale-while-revalidate=604800",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // WordPress URLs end in "/" (relier-website precedent): keep them identical.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["gsap"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Media in /public has no hash in the filename: rename on replace.
      { source: "/images/:path*", headers: [MEDIA_CACHE] },
      { source: "/videos/:path*", headers: [MEDIA_CACHE] },
    ];
  },
  // Destinations carry the trailing slash: one 308 hop, not two.
  async redirects() {
    return LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
