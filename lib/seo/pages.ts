/* ============================================================
   PAGE REGISTRY: every route of the site, its SEO copy and where it
   shows up (nav groups / footer columns / sitemap).
   Nav, footer, sitemap and per-page metadata all read from here, so adding
   a page = one entry + one app/<slug>/page.tsx.
   ============================================================ */

import type { Metadata } from "next";
import { DESTINATIONS } from "@/lib/data/destinations";
import { siteConfig } from "@/lib/site-config";

export type PageGroup =
  | "core"
  | "services"
  | "corporate"
  | "group"
  | "airports"
  | "locations"
  | "worldwide"
  | "fleet"
  | "about"
  | "legal";

export interface SitePage {
  path: string;
  /** Short label for nav/footer. */
  label: string;
  title: string;
  description: string;
  h1: string;
  group: PageGroup;
  noindex?: boolean;
  inSitemap?: boolean;
}

const brand = siteConfig.name;

/**
 * Slugs: kept from the live WordPress site (infinitylimocar.com) wherever the
 * page already exists there, so indexed URLs keep working with no redirect.
 * New pages take the slug the unreleased redesign (kinsta staging) already
 * used. Only the main pages are registered for now; city pages, fleet details
 * and the nationwide/worldwide catalogue come later.
 */
type Entry = [path: string, label: string, h1: string, description: string, group: PageGroup, extra?: Partial<SitePage>];

/** Destination meta description, kept within ~160 characters: the list of
 *  places is dropped when it would push it past that. */
function destinationDescription(d: (typeof DESTINATIONS)[number]): string {
  const tail = "booked through Infinity Limo Car and operated by vetted local affiliates.";
  if (d.kind === "airport") {
    const full = `Chauffeured airport transfers at ${d.airports}, ${tail}`;
    return full.length <= 160 ? full : `Chauffeured airport transfers in ${d.name}, ${tail}`;
  }
  const full = `Chauffeured car service in ${d.name} (${d.places}), ${tail}`;
  if (full.length <= 160) return full;
  const short = `Chauffeured car service in ${d.name}, ${tail}`;
  return `${short} One point of contact.`.length <= 160 ? `${short} One point of contact.` : short;
}

const ENTRIES: Entry[] = [
  // ─── Core ───
  ["/", "Home", "Luxury Car Service & Chauffeur Service",
    "Luxury car service, airport transfers and group transportation in Washington DC, Virginia and Maryland, with a 24/7 office and nationwide service via affiliates.", "core",
    { title: `Washington DC Chauffeur & Luxury Car Service | ${brand}` }],
  ["/get-a-quote", "Get a Quote", "Request a Quote",
    "Request a quote for airport transfers, hourly chauffeur service, corporate travel and group transportation in Washington DC. Our office replies 24/7.", "core"],
  ["/thank-you", "Thank You", "Thank you for your quote request",
    "We received your quote request.", "core", { noindex: true, inSitemap: false }],

  // ─── Services ───
  ["/services", "Services", "Chauffeured Transportation Services",
    "Airport transfers, point-to-point, hourly, corporate, group, event and wine tour transportation with professional chauffeurs across Washington DC, VA and MD.", "services"],
  ["/point-to-point-transportation", "Point-to-Point", "Point-to-Point Car Service",
    "Door-to-door chauffeured transfers between homes, hotels, offices and venues across Washington DC, Northern Virginia and Maryland. Quoted per trip.", "services"],
  ["/hourly-as-directed-chauffeur-service", "Hourly / As Directed", "Hourly & As-Directed Chauffeur Service",
    "Book a chauffeur and vehicle by the hour in Washington DC for meetings, errands and multi-stop days. Your driver waits and adapts as plans change.", "services"],
  ["/charter-bus-service-washington-dc", "Charter Bus", "Charter Bus Service in Washington DC",
    "Charter buses and motor coaches in Washington DC for groups, conferences, events and corporate programs, coordinated by one point of contact.", "services"],
  ["/washingtondc-city-tour-private", "Private Tours", "Private Tours of Washington DC",
    "Private chauffeured tours of Washington DC: monuments, museums, embassies and neighborhoods at your own pace, in a sedan, SUV or Sprinter.", "services"],
  ["/wedding-transportation-in-washington-dc", "Weddings", "Wedding Transportation in Washington DC",
    "Wedding transportation in Washington DC: limousines and SUVs for the couple, Sprinters and shuttles for the bridal party and guests, on a set timeline.", "services"],
  ["/prom-services-in-washington-dc", "Prom", "Prom Limo Service in Washington DC",
    "Prom limo and SUV service in Washington DC, Virginia and Maryland with licensed, professional chauffeurs and pickup and return times set in advance.", "services"],
  ["/wine-tour-services-in-washington-dc", "Wine Tours", "Wine Tours from Washington DC",
    "Private chauffeured wine tours from Washington DC to Virginia and Maryland wineries, in a sedan, SUV or Sprinter, with your chauffeur for the whole day.", "services"],
  ["/arlington-cemetery-professional-funeral-transportation-in-washington-dc", "Funeral & Memorial", "Funeral & Memorial Transportation",
    "Private transportation for families and guests attending a funeral or memorial at Arlington National Cemetery. Plan hotel, airport and return trips.", "services",
    // SEO audit 18-dec: the WP title ranked on "Arlington National Cemetery
    // Transportation"; keep that keyword in the title (the H1 stays).
    { title: `Arlington National Cemetery Funeral Transportation | ${brand}` }],
  ["/event-transportation-washington-dc", "Events & Sports", "Event Transportation in Washington DC",
    "Private rides in Washington DC for Commanders and Ravens games, concerts, galas and holiday parties, with group pickups and return trips planned ahead.", "services"],

  // ─── Corporate ───
  ["/corporate-travel-services-in-washington-dc", "Corporate", "Corporate Transportation in Washington DC",
    "Executive car service in Washington DC for airport transfers, meetings, conferences, roadshows and multi-stop business itineraries, with corporate accounts.", "corporate"],
  ["/executive-car-service-washington-dc", "Executive", "Executive Car Service",
    "Discreet executive car service in Washington DC for leaders, board members and visiting guests, with experienced chauffeurs and a 24/7 office.", "corporate"],
  ["/corporate-transportation-accounts", "Corporate Accounts", "Corporate Transportation Accounts",
    "Corporate transportation accounts in Washington DC: centralized booking for assistants and travel managers, consolidated billing and one contact.", "corporate"],
  ["/corporate-roadshow-transportation", "Roadshows", "Corporate Roadshow Transportation",
    "Roadshow transportation in Washington DC and beyond: tight multi-meeting schedules, a dedicated chauffeur and one coordinator for every change.", "corporate"],
  ["/employee-transportation-services", "Employee Transportation", "Employee Transportation Services",
    "Employee transportation in Washington DC, Virginia and Maryland: recurring shuttles and commuter programs for your staff, on a reliable schedule.", "corporate"],
  ["/meetings-conferences-transportation", "Meetings", "Meetings & Conference Transportation",
    "Ground transportation for meetings, offsites and conferences in Washington DC: airport arrivals, hotel shuttles and VIP cars from one coordinator.", "corporate"],
  ["/convention-transportation-washington-dc", "Conventions", "Convention Transportation in Washington DC",
    "Convention transportation in Washington DC: shuttle loops, multi-vehicle programs and VIP transfers for associations, planners and large events.", "corporate"],

  // ─── Group ───
  ["/group-transportation-in-washington-dc", "Group", "Group Transportation in Washington DC",
    "Group transportation in Washington DC with Sprinter vans, minibuses and motor coaches for teams, families, weddings and events of every size.", "group"],
  ["/hotel-event-shuttle-service", "Hotel & Event Shuttles", "Hotel & Event Shuttle Service",
    "Scheduled hotel and event shuttle service in Washington DC: loops between hotels, venues and airports for conferences, weddings and corporate events.", "group"],
  ["/shuttle-service-and-contract-services-in-washington-dc", "Shuttle & Contract Service", "Shuttle & Contract Service",
    "Long-term contract shuttle service in Washington DC for campuses, companies and institutions, with dedicated vehicles and a schedule you can rely on.", "group"],

  // ─── Airports ───
  ["/airport-pick-and-drop-in-washington-dc", "Airport", "Airport Car Service at DCA, IAD & BWI",
    "Book private airport pickup and drop-off for DCA, IAD and BWI. Chauffeured transfers with flight tracking across Washington DC, Virginia and Maryland.", "airports",
    // SEO audit 18-dec: WP title was "Washington DC Airport Transportation".
    { title: `Washington DC Airport Car Service: DCA, IAD & BWI | ${brand}` }],
  ["/dca-airport-limousine-car-service", "DCA (Washington National)", "DCA Airport Limo & Car Service",
    "DCA airport car and limo service to and from Reagan National Airport, with flight tracking, meet and greet at baggage claim or curbside pickup.", "airports"],
  ["/iad-airport-limo-car-service", "IAD (Washington Dulles)", "IAD Airport Limo & Car Service",
    "IAD airport car and limo service to and from Washington Dulles, with flight tracking, meet and greet in the arrivals area or curbside pickup.", "airports"],
  ["/bwi-airport-limo-car-service", "BWI (Baltimore/Washington)", "BWI Airport Limo & Car Service",
    "BWI airport car and limo service to and from Baltimore/Washington International, with flight tracking and meet and greet or curbside pickup.", "airports"],
  ["/private-aviation-fbo-transportation", "Private Aviation / FBO", "Private Aviation & FBO Transportation",
    "Private aviation and FBO transportation across the DC region, including Signature Aviation: lobby pickups, tail numbers and planeside timing.", "airports"],
  ["/washington-union-station-car-service", "Union Station", "Washington Union Station Car Service",
    "Car service at Washington Union Station: chauffeured pickups and drop-offs for Amtrak and MARC travelers, timed to your train and agreed meeting point.", "airports"],

  // ─── Locations ───
  ["/areas", "Areas", "Areas We Serve",
    "Car and limousine service across our main areas, Washington DC, Northern Virginia and Maryland, plus long-distance and nationwide trips through affiliates.", "locations"],
  ["/areas/limousine-and-car-services-in-washington-dc", "Washington DC", "Limousine & Car Service in Washington DC",
    "Car service and limousine service across Washington DC: hotels, government offices, embassies, event venues and every neighborhood, 24/7.", "locations"],
  ["/areas/limousine-and-car-service-in-virginia", "Virginia", "Limousine & Car Service in Virginia",
    "Car and limo service across Northern Virginia: Arlington, Alexandria, Fairfax, Tysons, McLean, Reston, Herndon, Ashburn, Leesburg and nearby cities.", "locations"],
  ["/areas/limousine-and-car-services-in-baltimore", "Baltimore", "Limousine & Car Service in Baltimore",
    "Car and limousine service in Baltimore, BWI and the Inner Harbor, with chauffeured transfers to Washington DC, Annapolis and the rest of Maryland.", "locations"],
  ["/maryland-chauffeured-transportation", "Maryland", "Maryland Chauffeured Transportation",
    "Chauffeured car service across Maryland: Bethesda, Rockville, Potomac, Silver Spring, National Harbor, Gaithersburg, Annapolis and Baltimore.", "locations"],

  // ─── Nationwide & Worldwide ───
  ["/nationwide-worldwide-chauffeured-transportation", "Nationwide & Worldwide", "Nationwide & Worldwide Chauffeured Transportation",
    "Chauffeured service across the US, Canada, Europe, the Middle East and Asia-Pacific through vetted affiliates, booked with one point of contact.", "worldwide"],
  // Destination pages (app/[destination]): generated from lib/data/destinations.ts.
  ...DESTINATIONS.map((d): Entry => [
    `/${d.slug}`,
    d.label,
    d.h1,
    destinationDescription(d),
    "worldwide",
  ]),

  // ─── Fleet ───
  ["/fleet", "Fleet", "Our Fleet",
    "Executive sedans, Mercedes-Benz S-Class, SUVs, the Cadillac Escalade IQL and Sprinters, plus Maybach, limousines, minibuses and motorcoaches through partners.", "fleet",
    { title: `Our Fleet: Sedans, SUVs, Sprinters & Coaches | ${brand}` }],

  // ─── About ───
  ["/about-us", "About", "About Infinity Limo Car",
    "A Springfield, VA chauffeured transportation company with a 24/7 office, serving Washington DC, Virginia and Maryland for over a decade.", "about"],
  ["/safety-professional-chauffeurs", "Safety & Chauffeurs", "Safety & Professional Chauffeurs",
    "Licensed, trained chauffeurs, many with six to eight years at Infinity, and the operating authority behind our service: USDOT, FMCSA, WMATC and MWAA.", "about"],
  ["/memberships-affiliations", "Memberships", "Memberships & Affiliations",
    "Infinity Limo Car memberships and affiliations: operating authority, professional associations, chambers of commerce and hospitality organizations.", "about"],
  ["/affiliate-program", "Affiliate Program", "Affiliate & Partner Program",
    "Partner with Infinity Limo Car in Washington DC: affiliate operators sending trips into DC, travel advisors and planners. 24/7 office and fast replies.", "about"],
  ["/testimonials", "Testimonials", "Testimonials",
    "Read what clients say about Infinity Limo Car: real Google reviews about our airport, corporate, wedding and event transportation in Washington DC.", "about"],
  ["/blog", "Blog", "Limo & Car Service Blog",
    "Guides on airport transfers, corporate travel, weddings, special events and limo costs in Washington DC, Virginia and Maryland, from Infinity Limo Car.", "about",
    { title: `Limo & Car Service Blog for Washington DC | ${brand}` }],
  ["/contact", "Contact", "Contact Us",
    "Contact Infinity Limo Car in Springfield, VA: call 703-310-6160 or email our 24/7 office for airport, corporate, group and event transportation.", "about"],

  // ─── Legal ───
  ["/privacy-and-policy", "Privacy Policy", "Privacy Policy",
    "How Infinity Limo Car collects, uses and protects the personal information you share through this website, our quote form and our booking process.", "legal"],
  ["/terms-and-conditions", "Terms & Conditions", "Terms & Conditions",
    "Terms and conditions that apply to the use of this website and to chauffeured transportation booked with Infinity Limo Car in Washington DC.", "legal"],
];

export const SITE_PAGES: SitePage[] = ENTRIES.map(([path, label, h1, description, group, extra]) => ({
  path,
  label,
  h1,
  description,
  group,
  title: `${h1} | ${brand}`,
  ...extra,
}));

export function getPage(path: string): SitePage {
  const page = SITE_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`Page not registered in lib/seo/pages.ts: ${path}`);
  return page;
}

export function pagesInGroup(group: PageGroup): SitePage[] {
  return SITE_PAGES.filter((p) => p.group === group);
}

export function pageUrl(page: SitePage): string {
  return `${siteConfig.url}${canonicalPath(page.path)}`;
}

/** trailingSlash is on (WordPress URL continuity). */
export const canonicalPath = (path: string) => (path === "/" ? "/" : `${path}/`);

/** Share image for every page (real session photo, 1200×630). A page's own
 *  `openGraph` replaces the layout's, so each one has to carry it. Rename the
 *  file when replacing it (30-day media cache, see next.config.mjs). */
export const SHARE_IMAGE = {
  url: "/images/og/infinity-limo-car-fleet-washington-dc.jpg",
  width: 1200,
  height: 630,
  alt: "Infinity Limo Car fleet in the Washington DC area: Lincoln Navigator and executive sedans",
};

export interface ShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/** Metadata for a registered route: `export const metadata = pageMetadata("/fleet")`. */
export function pageMetadata(path: string, image: ShareImage = SHARE_IMAGE): Metadata {
  const page = getPage(path);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalPath(page.path) },
    robots: page.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonicalPath(page.path),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}
