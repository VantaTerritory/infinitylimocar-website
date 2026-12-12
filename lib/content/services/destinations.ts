import { DESTINATIONS, REGION_HUB, REGION_LABEL, destinationPath, type Destination } from "@/lib/data/destinations";
import { photo } from "./shared";
import type { FaqItem, Item, ServiceContent } from "./types";

/**
 * Content of the nationwide & worldwide destination pages (lib/data/destinations.ts),
 * generated with the same model as every other hub (index archetype). The
 * frame is shared on purpose (how coordinated service works is the same in
 * every city); the place facts change per page.
 *
 * Photo: the worldwide hub's fleet photo, framed small. It shows Infinity's
 * own cars and no place, so it never suggests an office or fleet abroad.
 */
const HERO = photo(
  "infinity-limo-washington-dc-luxury-vehicle-fleet-0667.webp",
  "Black Mercedes-Benz S-Class, Cadillac Escalade and Mercedes-Benz EQ SUV parked in a row under trees",
  { small: true }
);

/** Same steps everywhere; an airport page's first fragment is the flight, a city's the route. */
function process(d: Destination): ServiceContent["process"] {
  return {
    title: "How coordinated service works",
    items: [
      {
        title: "Share the itinerary",
        kind: d.kind === "airport" ? "flight" : "route",
        text: "Dates in local time, flights or trains, addresses, passengers, luggage and the vehicle you prefer.",
      },
      { title: "We match a local provider", kind: "segments", text: "Each segment goes to a vetted affiliate with the right vehicle class and local licensing." },
      { title: "Confirm and stay in touch", kind: "review", text: "You get the confirmation and the chauffeur's details before travel; changes go through our office." },
    ],
    note: "Outside Washington DC, Virginia and Maryland, vehicles and chauffeurs are provided by vetted affiliate operators; each segment is confirmed before travel.",
  };
}

function lead(d: Destination): string {
  if (d.kind === "airport") {
    return `Pickups and drop-offs at ${d.airports}, arranged by our Washington office with a vetted local affiliate: flight, meeting point and chauffeur contact confirmed before you fly.`;
  }
  return `Chauffeured car service in ${d.name}, arranged by our Washington office and operated by vetted local affiliates, with one point of contact for the whole itinerary.`;
}

function intro(d: Destination): ServiceContent["intro"] {
  if (d.kind === "airport") {
    return {
      title: `${d.name}, booked with the office you already know`,
      body: [
        `Send the flight number and the destination (${d.places}, or anywhere else) and we confirm the vehicle, the meeting point and the chauffeur's contact with the local provider before the trip.`,
        "Arrivals are planned against the actual landing time; for departures we work back from your flight with time for check-in and security.",
      ],
    };
  }
  return {
    title: `${capitalize(d.name)}, as part of one itinerary`,
    body: [
      `Send the ${d.name} part of the trip with the rest of the itinerary: flights, hotels, meetings and passengers. Typical requests cover ${d.places}, with arrivals at ${d.airports}.`,
      d.note ?? "We match each segment with a vetted local provider and confirm the vehicle, the pickup details and the chauffeur's contact before you travel.",
      `Our own fleet operates in Washington DC, Virginia and Maryland. In ${d.name}, the vehicle and the chauffeur come from the local affiliate; planning, confirmation and changes stay with our office.`,
    ],
  };
}

function trips(d: Destination): ServiceContent["trips"] {
  const items: Item[] =
    d.kind === "airport"
      ? [
          { title: "Arrivals", text: `Meet and greet at ${d.name}, with the flight tracked.` },
          { title: "Departures", text: "Pickup timed back from your flight." },
          { title: "Hotel and office transfers", text: d.places },
          { title: "Private aviation", text: "FBO pickups where the airport or a nearby airfield handles private aircraft.", href: "/private-aviation-fbo-transportation" },
        ]
      : [
          { title: "Airport transfers", text: d.airports },
          { title: "Hourly / as directed", text: "A car and chauffeur for a day of meetings or several stops." },
          { title: "Roadshows and meetings", text: "Several meetings in one day, timed by one coordinator.", href: "/corporate-roadshow-transportation" },
          { title: "Groups and events", text: "Vans, minibuses or coaches for teams and guests, matched to the head count." },
        ];
  return { title: d.kind === "airport" ? `Trips through ${d.name}` : `Trips in ${d.name}`, items };
}

function faq(d: Destination): FaqItem[] {
  return [
    {
      question: `Does Infinity operate its own cars in ${d.name}?`,
      answer: `No. Our own fleet operates in the Washington region. In ${d.name}, service is provided by a vetted local affiliate and coordinated by our office, which stays your single point of contact.`,
    },
    {
      question: `Can ${d.name} be part of a multi-city request?`,
      answer: "Yes. Send the complete itinerary and every segment is reviewed and confirmed together, each with its local provider.",
    },
    {
      question: "What should I send for a quote?",
      answer: "Dates and times in local time, flight or train numbers, pickup and drop-off addresses, passengers, luggage and the preferred vehicle class.",
    },
  ];
}

function build(d: Destination): ServiceContent {
  const hub = REGION_HUB[d.region];
  const related = [hub, "/corporate-roadshow-transportation", "/corporate-transportation-accounts"].filter(
    (p, i, all) => p !== destinationPath(d) && all.indexOf(p) === i
  );
  return {
    archetype: "index",
    eyebrow: `${REGION_LABEL[d.region]} · Through vetted affiliates`,
    hero: HERO,
    quotePreset: { service_type: "Point-to-Point" },
    lead: lead(d),
    intro: intro(d),
    trips:
      d.kind === "hub"
        ? {
            title: `Where we coordinate in ${d.name}`,
            items: destinationRows((x) => x.region === d.region && x.slug !== d.slug),
          }
        : trips(d),
    process: process(d),
    related,
    faqTitle: `${d.label} Questions`,
    faq: faq(d),
  };
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const DESTINATIONS_CONTENT: Record<string, ServiceContent> = Object.fromEntries(
  DESTINATIONS.map((d) => [destinationPath(d), build(d)])
);

/** Linked rows for the worldwide hub, one group per region (anchors in the menu). */
export function destinationRows(filter: (d: Destination) => boolean): Item[] {
  return DESTINATIONS.filter(filter).map((d) => ({
    title: d.label,
    text: d.kind === "airport" ? d.airports : d.places,
    href: destinationPath(d),
  }));
}
