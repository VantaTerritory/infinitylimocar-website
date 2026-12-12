"use client";

import { useEffect, useRef } from "react";
import { createPin, type Pin } from "@/components/maps/pins";
import {
  loadGoogleMaps,
  onMapsAuthFailure,
  roadPath,
  type GMap,
  type GPolyline,
  type LatLngLiteral,
  type MapsLib,
} from "@/lib/maps/loadGoogleMaps";
import { MAP_OPTIONS, ONYX, arcPath, untab } from "@/lib/maps/style";
import type { TripPoint } from "./TripPoints";
import styles from "./TripMap.module.css";

/**
 * Map of the trip (home booking): pickup "A" and drop-off "B" as gold pins
 * with a short label, joined by a thin arc. The arc is a curve between the
 * two points, not a road route (Routes API is not enabled for the key).
 *
 * Lifecycle: mounted by the parent with `pair` null; Maps JS loads the first
 * time a pair arrives, the map is fitted, and `onReady` fires once the first
 * tiles are in (the parent then sets `shown`). `onFail` fires on a script
 * error, a key rejection (gm_authFailure) or no tiles after 6s. The map is
 * kept after that, so later pairs reuse it (no new map load).
 *
 * Motion (with `shown`): the CSS reveals the frame; here pin A then B pop in
 * and the arc draws. Reduced motion: pins and arc appear at once.
 * Decorative for assistive tech: role img + label, no tab stops inside.
 */

interface Pair {
  a: TripPoint;
  b: TripPoint;
}

interface Props {
  pair: Pair | null;
  shown: boolean;
  onReady: () => void;
  onFail: () => void;
}

const API_KEY = (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "").trim();

const POP_A = 300; // ms after `shown`: the frame is mostly revealed
const POP_STAGGER = 80;
const ARC_DELAY = 520;
const ARC_MS = 500;
const ARC_STEPS = 64;

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Under ~150 m apart: treat as one place (no arc, zoom 13). */
const samePlace = (a: LatLngLiteral, b: LatLngLiteral) =>
  Math.hypot(a.lat - b.lat, a.lng - b.lng) < 0.0015;

export default function TripMap({ pair, shown, onReady, onFail }: Props) {
  const canvas = useRef<HTMLDivElement>(null);
  const live = useRef<{
    lib: MapsLib;
    map: GMap;
    pins: [Pin, Pin];
    arc: GPolyline;
  } | null>(null);
  const path = useRef<LatLngLiteral[]>([]);
  const refit = useRef<() => void>(() => {});
  const shownRef = useRef(shown);
  const ready = useRef(false);
  const raf = useRef(0);
  const timers = useRef<number[]>([]);
  const cb = useRef({ onReady, onFail });

  useEffect(() => {
    cb.current = { onReady, onFail };
    shownRef.current = shown;
  });

  useEffect(() => onMapsAuthFailure(() => cb.current.onFail()), []);

  // Pair → load once, place pins, fit, arc.
  useEffect(() => {
    if (!pair) return;
    let cancelled = false;
    const { a, b } = pair;

    const place = () => {
      const m = live.current!;
      m.pins[0].set(a);
      m.pins[1].set(b);
      const same = samePlace(a, b);
      if (same) {
        path.current = [];
        refit.current = () => {
          m.map.setCenter({
            lat: (a.lat + b.lat) / 2,
            lng: (a.lng + b.lng) / 2,
          });
          m.map.setZoom(13);
        };
        refit.current();
      } else {
        // Arc first (instant); swapped for the driving route when it arrives.
        fit(arcPath(a, b, ARC_STEPS));
        roadPath(a, b).then((road) => {
          if (cancelled || !road || live.current !== m) return;
          // The road starts and ends on the nearest street: join it to the
          // exact pickup and drop-off so the line runs pin to pin.
          road = [a, ...road, b];
          fit(road);
          // The draw-in reads path.current each frame, so mid-animation it
          // simply continues along the road; otherwise swap it in place.
          if (shownRef.current && !raf.current) m.arc.setPath(road);
        });
      }
      // While visible, a changed address moves the pin and the line at once.
      if (shownRef.current) m.arc.setPath(path.current);
    };

    const fit = (line: LatLngLiteral[]) => {
      const m = live.current!;
      path.current = line;
      refit.current = () => fit(line);
      const bounds = new m.lib.LatLngBounds();
      line.forEach((p) => bounds.extend(p));
      const el = m.map.getDiv();
      const base = Math.round(
        Math.min(
          Math.max(Math.min(el.clientWidth, el.clientHeight) * 0.14, 40),
          80,
        ),
      );
      m.map.fitBounds(bounds, {
        top: base + 10,
        bottom: base + 34,
        left: base + 48,
        right: base + 48,
      });
    };

    loadGoogleMaps(API_KEY)
      .then((lib) => {
        if (cancelled || !canvas.current) return;
        if (!live.current) {
          const map = new lib.Map(canvas.current, {
            ...MAP_OPTIONS,
            center: { lat: 38.9072, lng: -77.0369 },
            zoom: 11,
          });
          const arc = new lib.Polyline({
            map,
            path: [],
            clickable: false,
            strokeColor: ONYX,
            strokeOpacity: 0.9,
            strokeWeight: 3,
          });
          live.current = {
            lib,
            map,
            arc,
            pins: [
              createPin(lib, map, "letter", "A", false, {
                kicker: "Pickup",
                start: true,
              }),
              createPin(lib, map, "letter", "B", false, { kicker: "Drop-off" }),
            ],
          };
          untab(canvas.current);
          // The frame grows in as it appears: re-frame the trip on any resize
          // so neither pin ends up cut at the edge.
          new ResizeObserver(() => refit.current()).observe(canvas.current);
        }
        place();
        if (ready.current) return cb.current.onReady();
        const timeout = window.setTimeout(
          () => !cancelled && cb.current.onFail(),
          6000,
        );
        live.current.lib.addListenerOnce(
          live.current.map,
          "tilesloaded",
          () => {
            window.clearTimeout(timeout);
            if (cancelled) return;
            ready.current = true;
            cb.current.onReady();
          },
        );
      })
      .catch(() => !cancelled && cb.current.onFail());

    return () => {
      cancelled = true;
    };
  }, [pair]);

  // Shown → pins pop, then the arc draws. Hidden → reset for the next entrance.
  useEffect(() => {
    const m = live.current;
    if (!m) return;
    const clear = () => {
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    clear();
    if (!shown) {
      m.pins.forEach((p) => p.hide());
      timers.current.push(window.setTimeout(() => m.arc.setPath([]), 220));
      return clear;
    }
    refit.current();
    const still = reduced();
    m.pins.forEach((p, i) => p.show(still ? 0 : POP_A + i * POP_STAGGER));
    if (still) {
      m.arc.setPath(path.current);
      return clear;
    }
    m.arc.setPath([]);
    raf.current = -1; // waiting to draw: a road arriving now is picked up by the draw-in
    timers.current.push(
      window.setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / ARC_MS, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const full = path.current;
          m.arc.setPath(
            full.slice(
              0,
              Math.max(2, Math.round(eased * (full.length - 1)) + 1),
            ),
          );
          raf.current = t < 1 ? requestAnimationFrame(tick) : 0;
        };
        raf.current = requestAnimationFrame(tick);
      }, ARC_DELAY),
    );
    return clear;
  }, [shown]);

  useEffect(
    () => () => {
      const m = live.current;
      if (!m) return;
      m.pins.forEach((p) => p.overlay.setMap(null));
      m.arc.setMap(null);
      live.current = null;
    },
    [],
  );

  return (
    <div
      className={styles.frame}
      data-shown={shown ? "" : undefined}
      role={shown ? "img" : undefined}
      aria-label={shown ? "Map of your pickup and drop-off" : undefined}
      aria-hidden={shown ? undefined : true}
      inert={!shown}
    >
      <div ref={canvas} className={styles.canvas} />
    </div>
  );
}
