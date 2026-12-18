/**
 * Home service cards ("Where we drive you"), also the order the /services
 * hub, the Services mega menu and the footer follow.
 *
 * ORDER = the client's Strategic Intake (source of truth):
 *  - 1.3: every service is "push"; ranked by value per trip and demand. The
 *    High, steady ones go first: airport (+ private aviation/FBO and Union
 *    Station), corporate & executive (incl. itinerary planning for executive
 *    assistants and meetings/conferences), point-to-point and hourly.
 *  - 2.2: priority clients are corporate accounts and executive assistants,
 *    so corporate sits right after airports.
 *  - Wine tours: seasonal but HIGH value ("about ten times an airport
 *    transfer"), so it is the featured, double-width card in the first half,
 *    not buried with the occasions.
 *  - Then groups (Sprinters; minibus/motorcoach via partner, high ticket),
 *    events & sports (holiday/corporate parties through December, Commanders
 *    and Ravens through February), funerals & Arlington (pushed most of the
 *    year), and the Medium ones last: weddings and DC tours.
 * Sports has no page of its own: on the live WordPress the Commanders/Ravens
 * landing IS /event-transportation-washington-dc/ (checked 4-dec-2026).
 *
 * `featured`: spans two columns on desktop (Wine tours and Proms: 3 + 3 + 3 + 3 slots). Photos: real
 * session photos only.
 */
export interface ServiceCard {
  name: string;
  fact: string;
  href: string;
  photo: { src: string; alt: string; className?: string };
  featured?: boolean;
}

const S = "/images/photos/session/";

export const SERVICE_CARDS: readonly ServiceCard[] = [
  {
    name: "Airports & private aviation",
    fact: "Meet & greet at DCA, IAD, BWI, the FBO lobby and Union Station",
    href: "/airport-pick-and-drop-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-0299.webp`, alt: "Black Cadillac Escalade by a covered walkway" },
  },
  {
    name: "Corporate & executive",
    fact: "One team for assistants, itineraries, meetings and accounts",
    href: "/corporate-travel-services-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-mercedes-s-class-car-service-0129.webp`, alt: "Black executive sedan at a columned entrance" },
  },
  {
    name: "Hourly & point-to-point",
    fact: "A car that waits, or one direct ride",
    href: "/hourly-as-directed-chauffeur-service",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-waldorf-astoria-0612.webp`, alt: "Black Cadillac Escalade IQ parked at a hotel entrance" },
  },
  {
    name: "Wine tours",
    fact: "Loudoun, Middleburg and Virginia wine country, with the ride home planned",
    href: "/wine-tour-services-in-washington-dc",
    // Wide source (2.3:1) for the double-width slot: a tight Sprinter profile lost its roof and wheels there.
    photo: { src: `${S}infinity-limo-washington-dc-luxury-vehicle-fleet-0429.webp`, alt: "Row of black Cadillac Escalades and a Mercedes-Benz Sprinter under trees" },
    featured: true,
  },
  {
    name: "Groups & shuttles",
    fact: "Sprinters to motorcoaches, one dispatch",
    href: "/group-transportation-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-sprinter-van-transportation-exterior-0137.webp`, alt: "Black Mercedes-Benz Sprinter van under trees" },
  },
  {
    name: "Events, sports & concerts",
    fact: "Commanders and Ravens games, concerts and holiday parties",
    href: "/event-transportation-washington-dc",
    photo: { src: `${S}fleet-hub-chauffeurs-suv-fleet.webp`, alt: "Infinity chauffeurs standing by a row of black Cadillac Escalades", className: "bw" },
  },
  {
    name: "Arlington Cemetery & funerals",
    fact: "Quiet, punctual service for families",
    href: "/arlington-cemetery-professional-funeral-transportation-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-scenic-0024.webp`, alt: "Two black SUVs parked before a columned building" },
  },
  {
    name: "Weddings & DC tours",
    fact: "Arrivals and waits timed with your planner",
    href: "/wedding-transportation-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-professional-chauffeur-service-0798.webp`, alt: "Bride and groom walking toward a black SUV" },
  },
  // Feedback 17-dec: Quinceañeras and Proms. Client photos of 18-dec (Drive
  // "20261218_Infinity_Prom_y_Quinceaneras", IMG_5830 / IMG_5832), cropped
  // below the faces: the guests are minors and no consent is on file.
  // Quinceañeras has no landing of its own: the card opens the quote with the
  // event set.
  {
    name: "Quinceañeras",
    fact: "The arrival, the family and the guests, on one timeline",
    href: "/get-a-quote?service_type=Meetings%20%26%20Events&event_details=Quincea%C3%B1era",
    photo: { src: `${S}quinceanera-white-dress-hummer-limousine.webp`, alt: "Quinceañera in a white high-low dress beside a white stretch Hummer limousine", className: "bw" },
  },
  {
    name: "Proms",
    fact: "Stretch limousines, SUVs and Sprinters, with a clear plan for parents",
    href: "/prom-services-in-washington-dc",
    // Double-width slot (second featured card, last row).
    photo: { src: `${S}prom-navy-gown-hummer-limousine.webp`, alt: "Prom guest in a navy beaded gown stepping into a white stretch limousine", className: "bw" },
    featured: true,
  },
];

/** Quote service types live with the quote form data. */
export { QUOTE_SERVICE_TYPES, type QuoteServiceType } from "./quote";
