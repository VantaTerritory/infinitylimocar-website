import type { LatLngLiteral } from "./loadGoogleMaps";

/**
 * Shared look and geometry for the site's Google maps (home trip map,
 * airport maps): one monochrome style, the same curve math and the same
 * "no tab stops inside a decorative map" rule.
 */

export const MAP_BG = "#ece7dd";

/** Monochrome, ivory land, white roads, soft grey water, no POI or transit. */
export const MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: MAP_BG }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8f877b" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f3eee4" }, { weight: 3 }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#9a9083" }] },
  { featureType: "administrative.neighborhood", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ visibility: "on" }, { color: "#e3ddd1" }] },
  { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#fbf9f4" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "road.highway", elementType: "geometry.fill", stylers: [{ color: "#ffffff" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ visibility: "on" }, { color: "#ddd6c9" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#d5d6d4" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#9a9a96" }] },
];

/** Base options for a decorative map: no default UI, cooperative gestures. */
export const MAP_OPTIONS = {
  styles: MAP_STYLES,
  backgroundColor: MAP_BG,
  disableDefaultUI: true,
  scaleControl: false,
  keyboardShortcuts: false,
  clickableIcons: false,
  gestureHandling: "cooperative",
} as const;

export const ONYX = "#15120f";

/* ─── Web Mercator (0..1 world units), so curves bow the same on screen ─── */
export const toWorld = ({ lat, lng }: LatLngLiteral) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return { x: (lng + 180) / 360, y: 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI) };
};
export const fromWorld = (x: number, y: number): LatLngLiteral => ({
  lat: (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI,
  lng: x * 360 - 180,
});

/** Quadratic curve from a to b, bowing up on screen by `bow` of its length. */
export function arcPath(a: LatLngLiteral, b: LatLngLiteral, steps = 64, bow = 0.26) {
  const p = toWorld(a);
  const q = toWorld(b);
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const len = Math.hypot(dx, dy);
  // Normal to the chord, pointing up on screen (negative y).
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const cx = (p.x + q.x) / 2 + nx * len * bow;
  const cy = (p.y + q.y) / 2 + ny * len * bow;
  const path: LatLngLiteral[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    path.push(fromWorld(u * u * p.x + 2 * u * t * cx + t * t * q.x, u * u * p.y + 2 * u * t * cy + t * t * q.y));
  }
  return path;
}

/**
 * No tab stops inside a decorative map: Google adds focusable nodes (map
 * div, attribution links) as it loads, so keep removing them. The links stay
 * visible and clickable. Returns the observer's disconnect.
 */
export function untab(root: HTMLElement) {
  const strip = () =>
    root.querySelectorAll<HTMLElement>("a[href], button, [tabindex]").forEach((n) => {
      if (n.tabIndex !== -1) n.tabIndex = -1;
    });
  strip();
  const mo = new MutationObserver(strip);
  mo.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["tabindex"] });
  return () => mo.disconnect();
}

/** Great-circle distance in statute miles (straight line, not a road route). */
export function milesBetween(a: LatLngLiteral, b: LatLngLiteral) {
  const R = 3958.8;
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
