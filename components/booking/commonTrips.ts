import { ITINERARIES } from "@/lib/data/itineraries";
import { AIRPORT_PLACES, type QuotePreset } from "@/lib/data/quote";

/**
 * "Common trips" chips above step 1 of /get-a-quote (spec §3.8): the eight
 * itineraries that used to be a carousel on the home. A chip preloads the
 * service type (and the airport when there is one). No arrows: "Airport to hotel".
 */
export interface CommonTrip {
  label: string;
  preset: QuotePreset;
}

const AIRPORT_PRESET: Record<string, QuotePreset> = {
  Airport: { airport_direction: "From Airport", aviation_type: "Commercial" },
  IAD: { airport_direction: "From Airport", aviation_type: "Commercial", pickup: AIRPORT_PLACES.IAD },
  BWI: { airport_direction: "From Airport", aviation_type: "Commercial", pickup: AIRPORT_PLACES.BWI },
  FBO: { airport_direction: "From Airport", aviation_type: "Private / FBO" },
};

const EVENT_DETAILS: Record<string, string> = { Wedding: "Wedding" };

export const COMMON_TRIPS: CommonTrip[] = ITINERARIES.map((it) => ({
  label: `${it.from} to ${/^[A-Z]{3}$/.test(it.to) ? it.to : it.to.toLowerCase()}`,
  preset: {
    service_type: it.service,
    ...(it.service === "Airport Transfer" ? AIRPORT_PRESET[it.from] : {}),
    ...(EVENT_DETAILS[it.to] ? { event_details: EVENT_DETAILS[it.to] } : {}),
  },
}));
