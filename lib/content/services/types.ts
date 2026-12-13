import type { PlaceMapKey } from "@/lib/data/airport-maps";
import type { QuotePreset } from "@/lib/data/quote";

/**
 * Content model for the service / corporate / group / airport / area /
 * nationwide pages (spec v2 §6). One object per route. `ServicePage` renders
 * by `archetype`, so pages of different kinds read and look different:
 *
 *  - arrival  : airports, FBO, Union Station. Where the chauffeur waits first.
 *  - business : corporate and group programs. Process on a curb line, who books.
 *  - occasion : weddings, prom, tours, wine, events. Photo-led, the day in order.
 *  - quiet    : Arlington Cemetery and funerals. Minimal, phone first.
 *  - index    : hubs and areas. Typographic index of children, coverage.
 *
 * Copy sources: the client's redesign (kinsta) for structure and facts, the
 * live site for FAQs, the Intake (via the feedback) for meeting points. Nothing
 * here is a price, policy, deadline, license or capacity that is not in
 * lib/data or lib/site-config.
 */

export type Archetype = "arrival" | "business" | "occasion" | "quiet" | "index";

/**
 * What a process step adds to the trip plan, drawn as a small UI fragment
 * above the step (ProcessLine). `review` stacks the steps before it into the
 * assembled plan. A step without a kind (or with one ProcessLine does not
 * know) renders as a plain text card.
 */
export type StepKind =
  | "route" // pickup A ··· B drop-off, + stop
  | "schedule" // date + time
  | "event" // date + time + meeting / dinner / event
  | "flight" // flight number + date, arrival to drop-off
  | "window" // hourly: start + hours
  | "party" // passengers, bags, vehicle
  | "fleet" // group vehicle mix
  | "service" // point-to-point / hourly / group
  | "contact" // trip contact + mobile
  | "account" // booker + billing
  | "segments" // per-segment vetted provider
  | "review"; // the assembled plan, confirmed by the office

export interface Item {
  title: string;
  text: string;
  href?: string;
  /** Process steps only: the plan fragment this step adds. */
  kind?: StepKind;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** A real session photo (public/images/photos/session/). The alt describes
 *  what is visible, never a place the photo does not show. */
export interface Photo {
  src: string;
  alt: string;
  /** "Place · Vehicle", only for a visually verified place. */
  caption?: string;
  /** Color file shown B/W until converted in file (spec §2.4). */
  bw?: boolean;
  /** Crop key (object-position), resolved in ServicePage.module.css. */
  crop?: "top" | "center" | "bottom" | "left" | "right";
  /** Low-resolution source: shown framed at ≤ 480px, never bled (spec §6.4). */
  small?: boolean;
  /** Legal attribution of a third-party photo (CC BY / BY-SA), shown small on
   *  the hero. Public-domain / CC0 photos need none. */
  credit?: PhotoCredit;
}

export interface PhotoCredit {
  author: string;
  /** Short license name, e.g. "CC BY-SA 4.0". */
  license: string;
  /** The photo's source page (author, license and file history). */
  href: string;
}

export interface ServiceContent {
  archetype: Archetype;
  /** Hero lead (1–2 sentences). The H1 always comes from lib/seo/pages.ts. */
  lead: string;
  /** Hero eyebrow (one of the page's two); defaults to siteConfig.serviceArea. */
  eyebrow?: string;
  hero: Photo;
  /** What the page already knows about the trip (spec §6.3). */
  quotePreset: QuotePreset;

  /** Short editorial text under the hero. No key-point cards. */
  intro?: { title: string; body: readonly string[] };

  /** Arrival: the meeting point of this place and what to send (spec §6.2 A.2). */
  meetPoint?: {
    code: string;
    /** Where the chauffeur waits, in the Intake's words. */
    where: string;
    /** Dispatch facts: what to send, what we track, how to reach us. */
    facts: readonly Item[];
  };
  /** Arrival hub: the full board of meeting points (DCA, IAD, BWI, FBO, WAS). */
  meetBoard?: boolean;
  /** Arrival: the place on a map beside its common destinations
   *  (lib/data/airport-maps.ts). */
  placeMap?: PlaceMapKey;
  /** Arrival: terminals / station layout and where we meet. Facts only from
   *  the official airport or station sites (sources cited in airports.ts). */
  terminals?: { title: string; lead?: string; items: readonly Item[] };

  /** Business: the company's own response story, set as a statement. */
  statement?: boolean;
  /** Business: who books and what they get, in two text columns. */
  audiences?: { title: string; columns: readonly Item[] };
  /** Business: three steps on a curb line with nodes (onyx band). */
  process?: { title: string; items: readonly Item[]; note?: string };

  /** Occasion: three real photos (one 4:5 + two 3:2), captions where verified. */
  gallery?: readonly [Photo, Photo, Photo];
  /** Occasion: the day in order, on the oxblood band. Quiet: what to expect. */
  day?: { title: string; items: readonly Item[]; note?: string };

  /** Index (area pages): the home's static area map (public/images/maps/
   *  area-<key>.svg) beside the coverage list. */
  areaMap?: "dc" | "va" | "md";

  /** Typical trips / places, as ruled rows (no cards). Index: coverage columns. */
  trips?: { title: string; lead?: string; items: readonly Item[] };

  /** Worldwide hub: linked destination groups; `id` is the heading id, so
   *  menu anchors (#us-locations) land on the group. */
  regions?: readonly { id: string; title: string; lead?: string; items: readonly Item[] }[];

  /** Hubs: child routes for the typographic index; name from the registry,
   *  photo from the child's own hero. */
  children?: {
    title: string;
    lead?: string;
    /** `featured`: double-width card on desktop (one per hub). */
    links: readonly { href: string; text: string; featured?: boolean }[];
  };

  /** A real Google review (lib/data/reviews.json) that names this place or
   *  service. Chauffeur first names become "[our chauffeur]" (spec §10). */
  review?: { author: string; excerpt?: string };

  /** Vehicles that fit, by FLEET slug (lib/data/fleet.ts). 3 photos (2 on quiet). */
  vehicles?: { title: string; lead?: string; slugs: readonly string[] };

  /** "Also useful" text links (registered paths); label from the registry. */
  related: readonly string[];

  faqTitle?: string;
  faq: readonly FaqItem[];
}
