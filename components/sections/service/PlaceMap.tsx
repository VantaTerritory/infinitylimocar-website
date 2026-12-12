import PlaceMapView, { type Ring, type ViewPoint, type ViewRow } from "@/components/maps/PlaceMapView";
import { MEET_POINTS } from "@/components/sections/home/MeetPoints";
import { DOWNTOWN, PLACE_MAPS, type MapPlace, type PlaceMapKey } from "@/lib/data/airport-maps";
import { prefillQuery, type QuotePreset } from "@/lib/data/quote";
import { milesBetween, toWorld } from "@/lib/maps/style";
import Head from "./Head";
import styles from "./PlaceMap.module.css";

/**
 * Arrival pages: the airport (or station) on a map beside its common
 * destinations. Each row gives the straight-line distance, computed from the
 * coordinates in lib/data/airport-maps.ts (never a drive time or a price),
 * and opens the quote form with this place as pickup and the row as drop-off.
 * Airports hub: the four places, each with its distance from downtown DC and
 * a link to its page.
 */

/* Frame 4:3 (W × H units); room for the labels below the pins. */
const W = 4;
const H = 3;
const PAD = { x: 0.14, top: 0.13, bottom: 0.2 };
const MI_PER_DEG_LAT = 69.17;
const RING_STEPS = [5, 10, 20, 30, 40];

const fmtMiles = (mi: number) => `About ${mi < 1 ? "1" : Math.round(mi)} mi, straight-line`;

function project(points: readonly MapPlace[]) {
  const w = points.map(toWorld);
  const xs = w.map((p) => p.x);
  const ys = w.map((p) => p.y);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const boxW = W * (1 - 2 * PAD.x);
  const boxH = H * (1 - PAD.top - PAD.bottom);
  const s = Math.min(boxW / (maxX - minX || 1e-9), boxH / (maxY - minY || 1e-9));
  const offX = W * PAD.x + (boxW - (maxX - minX) * s) / 2;
  const offY = H * PAD.top + (boxH - (maxY - minY) * s) / 2;
  const at = (p: MapPlace) => {
    const q = toWorld(p);
    return { x: (((q.x - minX) * s + offX) / W) * 100, y: (((q.y - minY) * s + offY) / H) * 100 };
  };
  return { at, scale: s };
}

export default function PlaceMap({ mapKey, preset }: { mapKey: PlaceMapKey; preset: QuotePreset }) {
  const data = PLACE_MAPS[mapKey];
  const { at, scale } = project([...data.hubs, ...data.destinations]);
  const hub = data.hubs[0];
  const isHub = data.hubs.length > 1;

  const hubs: ViewPoint[] = data.hubs.map((h) => ({ id: h.id, label: isHub ? h.code : h.label, lat: h.lat, lng: h.lng, ...at(h) }));
  const destinations: ViewPoint[] = data.destinations.map((d) => ({ id: d.id, label: d.name, lat: d.lat, lng: d.lng, ...at(d) }));

  // Straight-line rings around the single hub, in % of the frame width.
  const far = Math.max(0, ...data.destinations.map((d) => milesBetween(hub, d)));
  const worldPerMile = 1 / (360 * MI_PER_DEG_LAT * Math.cos((hub.lat * Math.PI) / 180));
  const rings: Ring[] = isHub
    ? []
    : RING_STEPS.filter((mi) => mi <= far * 1.05)
        .slice(-3)
        .map((mi) => ({ r: ((mi * worldPerMile * scale) / W) * 100, label: `${mi} mi` }));

  const rows: ViewRow[] = isHub
    ? data.hubs.map((h) => {
        const meet = MEET_POINTS.find((m) => m.code === h.code);
        return {
          id: h.id,
          badge: h.code,
          title: h.name,
          meta: `${h.summary} · ${fmtMiles(milesBetween(h, DOWNTOWN)).replace(", straight-line", " from the White House, straight-line")}`,
          href: meet?.href ?? "/airport-pick-and-drop-in-washington-dc",
          action: "Details",
        };
      })
    : data.destinations.map((d, i) => ({
        id: d.id,
        badge: String(i + 1),
        title: d.name,
        meta: fmtMiles(milesBetween(hub, d)),
        href: `/get-a-quote/?${prefillQuery({ ...preset, pickup: hub.pickup, dropoff: d.dropoff })}`,
        action: "Quote this ride",
      }));

  const where = isHub ? "the Washington region" : hub.name;
  const mapLabel = isHub
    ? "Map of the Washington region with Reagan National, Dulles, BWI Marshall and Union Station"
    : `Map of ${hub.name} and common destinations: ${data.destinations.map((d) => d.name).join(", ")}`;

  return (
    <div className={styles.block}>
      <Head
        id="map-title"
        kicker={isHub ? "Airports & station" : "Common destinations"}
        icon="pin"
        title={isHub ? "Three airports and Union Station" : `Where travelers go from ${hub.short}`}
        lead={
          isHub
            ? "Distances are straight-line from the White House, not driving routes. Each place has its own meeting point."
            : `Distances are straight-line from ${where}, not driving routes. Pick a destination to start a quote with both addresses filled in.`
        }
      />
      <PlaceMapView
        mapLabel={mapLabel}
        hubs={hubs}
        destinations={destinations}
        rings={rings}
        rows={rows}
        listLabel={isHub ? "Airports and station" : `Common destinations from ${hub.name}`}
      />
    </div>
  );
}
