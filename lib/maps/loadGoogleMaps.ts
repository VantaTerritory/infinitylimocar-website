/**
 * Lazy Maps JavaScript API loader (dynamic bootstrap: `loading=async` +
 * `importLibrary`). Called only when a map is actually needed; the script is
 * injected once and the promise is shared. No @types/google.maps dependency:
 * the few classes the trip map uses are typed below.
 *
 * Failures: script error → the promise rejects. An invalid or referrer-
 * restricted key loads the script and then calls window.gm_authFailure;
 * `onMapsAuthFailure` lets a map hide itself when that happens.
 */

export interface LatLngLiteral {
  lat: number;
  lng: number;
}
export interface Point {
  x: number;
  y: number;
}
interface Projection {
  fromLatLngToDivPixel(latLng: LatLngLiteral | GLatLng): Point | null;
}
interface GLatLng {
  lat(): number;
  lng(): number;
}
export interface GMap {
  fitBounds(bounds: GLatLngBounds, padding?: number | { top: number; right: number; bottom: number; left: number }): void;
  setCenter(latLng: LatLngLiteral): void;
  setZoom(zoom: number): void;
  getDiv(): HTMLElement;
}
export interface GLatLngBounds {
  extend(p: LatLngLiteral): GLatLngBounds;
}
export interface GPolyline {
  setPath(path: LatLngLiteral[]): void;
  setMap(map: GMap | null): void;
}
export interface GOverlayView {
  setMap(map: GMap | null): void;
  getPanes(): { overlayLayer: HTMLElement; floatPane: HTMLElement } | null;
  getProjection(): Projection | null;
  onAdd?(): void;
  draw?(): void;
  onRemove?(): void;
}
export interface MapsEventListener {
  remove(): void;
}

export interface MapsLib {
  Map: new (el: HTMLElement, opts: Record<string, unknown>) => GMap;
  OverlayView: new () => GOverlayView;
  Polyline: new (opts: Record<string, unknown>) => GPolyline;
  LatLngBounds: new () => GLatLngBounds;
  addListenerOnce: (target: object, event: string, cb: () => void) => MapsEventListener;
}

interface GoogleGlobal {
  maps: {
    importLibrary(name: "maps"): Promise<Pick<MapsLib, "Map" | "OverlayView" | "Polyline">>;
    importLibrary(name: "routes"): Promise<{ Route: RouteClass }>;
    importLibrary(name: "core"): Promise<{
      LatLngBounds: MapsLib["LatLngBounds"];
      event: { addListenerOnce: MapsLib["addListenerOnce"] };
    }>;
  };
}

interface RouteClass {
  computeRoutes(request: {
    origin: LatLngLiteral;
    destination: LatLngLiteral;
    travelMode: "DRIVING";
    fields: string[];
  }): Promise<{ routes?: { path?: { lat: number; lng: number }[] }[] }>;
}

type MapsWindow = Window & {
  google?: GoogleGlobal;
  gm_authFailure?: () => void;
  __infinityMapsReady?: () => void;
};

let pending: Promise<MapsLib> | null = null;
let authFailed = false;
const authListeners = new Set<() => void>();

/** Subscribe to a key/referrer rejection; returns the unsubscribe. */
export function onMapsAuthFailure(cb: () => void) {
  if (authFailed) cb();
  authListeners.add(cb);
  return () => {
    authListeners.delete(cb);
  };
}

export function loadGoogleMaps(apiKey: string): Promise<MapsLib> {
  if (pending) return pending;
  const w = window as MapsWindow;
  pending = new Promise<void>((resolve, reject) => {
    if (!apiKey) return reject(new Error("no key"));
    if (w.google?.maps) return resolve();
    w.gm_authFailure = () => {
      authFailed = true;
      authListeners.forEach((cb) => cb());
    };
    w.__infinityMapsReady = () => resolve();
    const s = document.createElement("script");
    s.src =
      `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}` +
      `&v=weekly&loading=async&callback=__infinityMapsReady`;
    s.async = true;
    s.onerror = () => reject(new Error("maps script failed"));
    document.head.appendChild(s);
  }).then(async () => {
    const g = w.google!.maps;
    const [maps, core] = await Promise.all([g.importLibrary("maps"), g.importLibrary("core")]);
    return {
      Map: maps.Map,
      OverlayView: maps.OverlayView,
      Polyline: maps.Polyline,
      LatLngBounds: core.LatLngBounds,
      addListenerOnce: core.event.addListenerOnce,
    };
  });
  return pending;
}

const roads = new Map<string, Promise<LatLngLiteral[] | null>>();
let googleDenied = false;

/** Google Routes API (Maps JS "routes" library). Throws when the key lacks it. */
async function googleRoad(a: LatLngLiteral, b: LatLngLiteral): Promise<LatLngLiteral[] | null> {
  const g = (window as MapsWindow).google?.maps;
  if (!g) return null;
  const { Route } = await g.importLibrary("routes");
  const { routes } = await Route.computeRoutes({ origin: a, destination: b, travelMode: "DRIVING", fields: ["path"] });
  return routes?.[0]?.path?.map((p) => ({ lat: p.lat, lng: p.lng })) ?? null;
}

/** OSRM (OpenStreetMap road data). Only coordinates are sent, never addresses. */
async function osrmRoad(a: LatLngLiteral, b: LatLngLiteral): Promise<LatLngLiteral[] | null> {
  const url = `https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data: { routes?: { geometry: { coordinates: [number, number][] } }[] } = await res.json();
  return data.routes?.[0]?.geometry.coordinates.map(([lng, lat]) => ({ lat, lng })) ?? null;
}

/**
 * Driving path between two points, to draw the trip like a navigation app.
 * Google Routes API first; while the key doesn't have it enabled (403), the
 * OSRM public router. Null if both fail: the caller keeps its arc. Cached
 * per pair.
 */
export function roadPath(a: LatLngLiteral, b: LatLngLiteral): Promise<LatLngLiteral[] | null> {
  const key = [a.lat, a.lng, b.lat, b.lng].map((n) => n.toFixed(5)).join(",");
  let hit = roads.get(key);
  if (!hit) {
    hit = (async () => {
      if (!googleDenied) {
        try {
          const path = await googleRoad(a, b);
          if (path && path.length > 1) return path;
        } catch (e) {
          if (/PERMISSION_DENIED|REQUEST_DENIED/.test(String(e))) googleDenied = true;
        }
      }
      const path = await osrmRoad(a, b).catch(() => null);
      return path && path.length > 1 ? path : null;
    })().then((path) => {
      if (!path) roads.delete(key);
      return path;
    });
    roads.set(key, hit);
  }
  return hit;
}
