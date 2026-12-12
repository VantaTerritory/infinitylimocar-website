"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { loadGoogleMaps, onMapsAuthFailure, type GMap, type GPolyline, type LatLngLiteral } from "@/lib/maps/loadGoogleMaps";
import { MAP_OPTIONS, ONYX, arcPath, untab } from "@/lib/maps/style";
import { cn } from "@/lib/utils/cn";
import { createPin, type Pin } from "./pins";
import styles from "./PlaceMap.module.css";

/**
 * Airport / station map beside its destination rows (arrival pages).
 *
 * Two layers in one 4:3 frame:
 *  - static schematic (server-rendered SVG + HTML labels, no JS needed): the
 *    gold hub, numbered destination dots and straight-line distance rings.
 *    It is what shows before Maps loads, without a key, or if Maps fails.
 *  - Google map (same style and pins as the home trip map), loaded only when
 *    the frame comes within 300px of the viewport: one Maps JS load and one
 *    map per page view. It fades in over the schematic once tiles are in.
 * Hovering or focusing a row highlights its pin in both layers.
 * The map is decorative (role img + label); the rows are the content.
 */

export interface ViewPoint extends LatLngLiteral {
  id: string;
  label: string;
  /** Position in the static schematic, % of the 4:3 frame. */
  x: number;
  y: number;
}

export interface ViewRow {
  id: string;
  /** Badge: the destination number or the hub code. */
  badge: string;
  title: string;
  meta: string;
  href: string;
  /** Visible action text (also part of the link's name). */
  action: string;
}

export interface Ring {
  r: number; // % of the frame width
  label: string;
}

interface Props {
  mapLabel: string;
  hubs: readonly ViewPoint[];
  destinations: readonly ViewPoint[];
  rings: readonly Ring[];
  rows: readonly ViewRow[];
  listLabel: string;
}

const API_KEY = (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "").trim();
const POP_MS_STAGGER = 60;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PlaceMapView({ mapLabel, hubs, destinations, rings, rows, listLabel }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const pins = useRef(new Map<string, Pin>());
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Lazy: only request Maps JS when the frame approaches the viewport.
  useEffect(() => {
    const el = frame.current;
    if (!el || !API_KEY) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => onMapsAuthFailure(() => setFailed(true)), []);

  const multiHub = hubs.length > 1;

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    let map: GMap | null = null;
    const arcs: GPolyline[] = [];
    const made = pins.current;
    let stopUntab: (() => void) | undefined;
    let timeout = 0;

    loadGoogleMaps(API_KEY)
      .then((lib) => {
        if (cancelled || !canvas.current) return;
        // Fractional zoom: fitBounds can frame the places tightly instead of
        // snapping to the next whole zoom level out.
        map = new lib.Map(canvas.current, { ...MAP_OPTIONS, center: hubs[0], zoom: 10, isFractionalZoomEnabled: true });
        stopUntab = untab(canvas.current);

        const bounds = new lib.LatLngBounds();
        [...hubs, ...destinations].forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
        const w = canvas.current.clientWidth;
        const pad = Math.round(Math.min(Math.max(w * 0.08, 36), 64));
        map.fitBounds(bounds, { top: pad, bottom: pad + 30, left: pad + 30, right: pad + 30 });

        // Thin arcs from the single hub to each destination (subtle, static).
        if (hubs.length === 1) {
          destinations.forEach((d) =>
            arcs.push(
              new lib.Polyline({
                map,
                path: arcPath(hubs[0], d, 32, 0.16),
                clickable: false,
                strokeColor: ONYX,
                strokeOpacity: 0.28,
                strokeWeight: 1.5,
              })
            )
          );
        }
        hubs.forEach((h) => {
          const pin = createPin(lib, map!, "hub", "", multiHub);
          pin.set(h);
          made.set(h.id, pin);
        });
        destinations.forEach((d, i) => {
          const pin = createPin(lib, map!, "dest", String(i + 1));
          pin.set(d);
          made.set(d.id, pin);
        });

        timeout = window.setTimeout(() => !cancelled && setFailed(true), 8000);
        lib.addListenerOnce(map, "tilesloaded", () => {
          window.clearTimeout(timeout);
          if (cancelled) return;
          setReady(true);
          // Pins pop once: hubs first, then the destinations, 60ms apart.
          const still = reduced();
          let i = 0;
          made.forEach((pin) => pin.show(still ? 0 : 120 + i++ * POP_MS_STAGGER));
        });
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      stopUntab?.();
      made.forEach((p) => p.overlay.setMap(null));
      made.clear();
      arcs.forEach((a) => a.setMap(null));
    };
  }, [near, hubs, destinations, multiHub]);

  useEffect(() => {
    pins.current.forEach((pin, id) => pin.setActive(id === active));
  }, [active, ready]);

  const live = ready && !failed;

  return (
    <div className={styles.grid}>
      <div ref={frame} className={styles.frame} role="img" aria-label={mapLabel} data-live={live ? "" : undefined}>
        {/* Static schematic: before Maps loads, without JS, or if Maps fails. */}
        <div className={styles.schematic} aria-hidden="true">
          <svg className={styles.rings} viewBox="0 0 400 300" preserveAspectRatio="none">
            {rings.map((r) => (
              <ellipse
                key={r.label}
                cx={(hubs[0].x / 100) * 400}
                cy={(hubs[0].y / 100) * 300}
                rx={(r.r / 100) * 400}
                ry={(r.r / 100) * 400}
                className={styles.ring}
              />
            ))}
          </svg>
          {rings.map((r) => (
            <span
              key={r.label}
              className={styles.ringLabel}
              style={{ left: `${hubs[0].x}%`, top: `calc(${hubs[0].y}% - ${(r.r * 4) / 3}%)` }}
            >
              {r.label}
            </span>
          ))}
          {destinations.map((d, i) => (
            <span
              key={d.id}
              className={cn(styles.dot, active === d.id && styles.dotActive)}
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
            >
              <span className={styles.dotDisc}>{i + 1}</span>
              <span className={styles.dotLabel}>{d.label}</span>
            </span>
          ))}
          {hubs.map((h) => (
            <span
              key={h.id}
              className={cn(styles.hub, multiHub && styles.hubSide, active === h.id && styles.hubActive)}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
            >
              <span className={styles.hubDisc} />
              <span className={styles.hubLabel}>{h.label}</span>
            </span>
          ))}
        </div>
        {near && !failed ? <div ref={canvas} className={styles.canvas} /> : null}
      </div>

      <ul className={cn(styles.list, multiHub && styles.listHubs)} aria-label={listLabel} data-reveal-stagger="">
        {rows.map((r) => (
          <li key={r.id} className={styles.item}>
            <Link
              href={r.href}
              className={styles.row}
              onMouseEnter={() => setActive(r.id)}
              onMouseLeave={() => setActive((a) => (a === r.id ? null : a))}
              onFocus={() => setActive(r.id)}
              onBlur={() => setActive((a) => (a === r.id ? null : a))}
            >
              <span className={cn(styles.badge, multiHub && styles.badgeHub)} aria-hidden="true">
                {r.badge}
              </span>
              <span className={styles.text}>
                <span className={styles.title}>{r.title}</span>
                <span className={styles.meta}>{r.meta}</span>
              </span>
              <span className={styles.action}>
                <span className={styles.actionText}>{r.action}</span>
                <span className={styles.go} aria-hidden="true">
                  <ArrowIcon size={12} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
