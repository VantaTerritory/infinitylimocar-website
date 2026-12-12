import { AIRPORT_PLACES } from "@/lib/data/quote";

/**
 * Airport / station maps on the arrival pages (PlaceMap). Coordinates are
 * public WGS84 positions, rounded to 4 decimals (~10 m), sanity-checked
 * against each other and the official airport maps:
 *  - terminals: the passenger terminal building (curb side), not the
 *    airport reference point, which sits on the airfield.
 *  - destinations: a recognisable centre of the place (a landmark or main
 *    square), not a neighborhood boundary.
 * Distances on the page are computed from these (great-circle, "straight-
 * line"): never a drive time, never a price.
 */

export interface MapPlace {
  id: string;
  /** Row title and pin label. */
  name: string;
  lat: number;
  lng: number;
}

/** A gold pin: an airport terminal or the station. */
export interface MapHub extends MapPlace {
  /** Code on the dispatch board (MEET_POINTS): DCA, IAD, BWI, WAS. */
  code: string;
  /** Short name for titles: "DCA", "Union Station". */
  short: string;
  /** Pin label, e.g. "DCA · Terminal 2". */
  label: string;
  /** One-line layout summary for the airports hub (see airports.ts sources). */
  summary: string;
  /** Quote prefill value for pickup (AIRPORT_PLACES). */
  pickup: string;
}

/** Destinations: the quote prefill value for drop-off is `dropoff`. */
export interface MapDestination extends MapPlace {
  dropoff: string;
}

/* ─── Terminals and the station ─── */
export const HUBS = {
  DCA: { id: "dca", code: "DCA", short: "DCA", summary: "Terminals 1 and 2", name: "Reagan National (DCA)", label: "DCA · Terminal 2", pickup: AIRPORT_PLACES.DCA, lat: 38.8526, lng: -77.0424 },
  IAD: { id: "iad", code: "IAD", short: "Dulles", summary: "Main Terminal, concourses A to D", name: "Washington Dulles (IAD)", label: "IAD · Main Terminal", pickup: AIRPORT_PLACES.IAD, lat: 38.9531, lng: -77.4477 },
  BWI: { id: "bwi", code: "BWI", short: "BWI", summary: "One terminal, concourses A to E", name: "BWI Marshall", label: "BWI · Terminal", pickup: AIRPORT_PLACES.BWI, lat: 39.1789, lng: -76.6684 },
  WAS: { id: "was", code: "WAS", short: "Union Station", summary: "Amtrak, MARC and VRE trains", name: "Washington Union Station", label: "Union Station", pickup: AIRPORT_PLACES.WAS, lat: 38.8973, lng: -77.0063 },
} as const satisfies Record<string, MapHub>;

/* ─── Common destinations ─── */
const D = {
  downtown: { id: "downtown", name: "Downtown DC & the White House", dropoff: "Downtown Washington, DC", lat: 38.8977, lng: -77.0365 },
  capitol: { id: "capitol", name: "Capitol Hill", dropoff: "Capitol Hill, Washington, DC", lat: 38.8899, lng: -77.0091 },
  georgetown: { id: "georgetown", name: "Georgetown", dropoff: "Georgetown, Washington, DC", lat: 38.9097, lng: -77.0654 },
  wharf: { id: "wharf", name: "The Wharf", dropoff: "The Wharf, Washington, DC", lat: 38.8794, lng: -77.0249 },
  convention: { id: "convention", name: "Walter E. Washington Convention Center", dropoff: "Walter E. Washington Convention Center, Washington, DC", lat: 38.9046, lng: -77.0228 },
  crystal: { id: "crystal", name: "Crystal City, Arlington", dropoff: "Crystal City, Arlington, VA", lat: 38.8576, lng: -77.0514 },
  rosslyn: { id: "rosslyn", name: "Rosslyn, Arlington", dropoff: "Rosslyn, Arlington, VA", lat: 38.8966, lng: -77.0716 },
  oldtown: { id: "oldtown", name: "Old Town Alexandria", dropoff: "Old Town Alexandria, VA", lat: 38.8048, lng: -77.047 },
  tysons: { id: "tysons", name: "Tysons", dropoff: "Tysons, VA", lat: 38.9187, lng: -77.2311 },
  reston: { id: "reston", name: "Reston Town Center", dropoff: "Reston Town Center, Reston, VA", lat: 38.9586, lng: -77.357 },
  ashburn: { id: "ashburn", name: "Ashburn", dropoff: "Ashburn, VA", lat: 39.0438, lng: -77.4874 },
  bethesda: { id: "bethesda", name: "Bethesda", dropoff: "Bethesda, MD", lat: 38.9847, lng: -77.0947 },
  harbor: { id: "harbor", name: "Baltimore Inner Harbor", dropoff: "Inner Harbor, Baltimore, MD", lat: 39.2857, lng: -76.6107 },
  annapolis: { id: "annapolis", name: "Annapolis", dropoff: "Annapolis, MD", lat: 38.9784, lng: -76.4922 },
  columbia: { id: "columbia", name: "Columbia", dropoff: "Columbia, MD", lat: 39.2037, lng: -76.861 },
  nationalHarbor: { id: "national-harbor", name: "National Harbor", dropoff: "National Harbor, MD", lat: 38.7826, lng: -77.0168 },
  dca: { id: "to-dca", name: "Reagan National (DCA)", dropoff: AIRPORT_PLACES.DCA, lat: HUBS.DCA.lat, lng: HUBS.DCA.lng },
} as const satisfies Record<string, MapDestination>;

export type PlaceMapKey = "hub" | "DCA" | "IAD" | "BWI" | "WAS";

export interface PlaceMapData {
  /** Gold pins. One on a single-place page, four on the airports hub. */
  hubs: readonly MapHub[];
  /** Numbered onyx pins + the destination rows (single-place pages). */
  destinations: readonly MapDestination[];
}

export const PLACE_MAPS: Record<PlaceMapKey, PlaceMapData> = {
  hub: { hubs: [HUBS.DCA, HUBS.IAD, HUBS.BWI, HUBS.WAS], destinations: [] },
  DCA: { hubs: [HUBS.DCA], destinations: [D.downtown, D.capitol, D.georgetown, D.crystal, D.oldtown, D.bethesda] },
  IAD: { hubs: [HUBS.IAD], destinations: [D.reston, D.ashburn, D.tysons, D.rosslyn, D.georgetown, D.downtown] },
  BWI: { hubs: [HUBS.BWI], destinations: [D.harbor, D.columbia, D.annapolis, D.bethesda, D.downtown, D.nationalHarbor] },
  WAS: { hubs: [HUBS.WAS], destinations: [D.capitol, D.convention, D.downtown, D.wharf, D.georgetown, D.dca] },
};

/** Reference point for the hub page's distances: the White House area. */
export const DOWNTOWN = D.downtown;
