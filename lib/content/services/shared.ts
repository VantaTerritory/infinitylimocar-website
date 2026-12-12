import { siteConfig } from "@/lib/site-config";
import type { Item, Photo } from "./types";

/** Real session photo (public/images/photos/session/). */
export const photo = (file: string, alt: string, extra: Omit<Photo, "src" | "alt"> = {}): Photo => ({
  src: `/images/photos/session/${file}`,
  alt,
  ...extra,
});

/** Dispatch facts shared by the commercial airports (spec §6.2 A.2). */
export const FACT_FLIGHT: Item = {
  title: "Send the airline and flight number",
  text: "With the date, passengers, checked bags and the destination address. Add meet & greet for the name sign.",
};
export const FACT_OFFICE: Item = {
  title: "The office is open 24/7",
  text: `If anything changes on the day, call ${siteConfig.phone.display}. Replies usually take minutes.`,
};

/** Step sets reused across pages (kinsta "How it works" blocks, condensed). */

export const STEPS_TRIP: Item[] = [
  { title: "Share the route", kind: "route", text: "Complete pickup and drop-off addresses, plus any stop you already know about." },
  { title: "Confirm the schedule", kind: "event", text: "Pickup date and time, and the meeting, dinner or event you need to reach." },
  { title: "Describe the party", kind: "party", text: "Passenger count, luggage and the vehicle you prefer." },
  { title: "Review the plan", kind: "review", text: "We confirm the vehicle, timing and a reachable contact before service." },
];

export const STEPS_AIRPORT: Item[] = [
  { title: "Send the flight", kind: "flight", text: "Airport, airline, flight number, date, passengers, luggage and destination." },
  { title: "Choose the meeting plan", text: "Curbside, or meet & greet with a name sign at baggage claim, arrivals or the FBO lobby." },
  { title: "We follow the flight", kind: "schedule", text: "Arrival timing is tracked, so the pickup moves with an early or late landing." },
  { title: "Straight to the destination", kind: "review", text: "A private ride to the hotel, office, residence or venue you confirmed." },
];

export const STEPS_GROUP: Item[] = [
  { title: "Share the itinerary", kind: "route", text: "Dates, every pickup and destination, headcount, luggage and event times." },
  { title: "Build the vehicle plan", kind: "fleet", text: "One vehicle or a mix of Sprinters, minibuses and coaches, sized to the group." },
  { title: "Confirm manifest and contacts", kind: "contact", text: "Pickup waves, passenger lists and an on-site contact for each movement." },
  { title: "Coordinate the day", kind: "review", text: "Dispatch keeps vehicles, timing and changes aligned with your coordinator." },
];

export const STEPS_PROGRAM: Item[] = [
  { title: "Discuss requirements", kind: "route", text: "Travelers, routes, frequency, who books and how billing should work." },
  { title: "Set up the program", kind: "account", text: "Contacts, booking authority, reservation details and invoicing preferences." },
  { title: "Book and adjust", kind: "review", text: "Reservations run through one team, with changes handled as the schedule evolves." },
];

/** Shared lines, so the same fact reads the same everywhere. */
export const AIRPORTS_LINE = "Reagan National (DCA), Washington Dulles (IAD) and Baltimore/Washington (BWI)";
