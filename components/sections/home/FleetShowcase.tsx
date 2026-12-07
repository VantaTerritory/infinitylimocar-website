"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import FleetPhoto from "@/components/sections/fleet/FleetPhoto";
import { hasPhoto } from "@/components/sections/fleet/fleetPhotos";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import LineIcon from "@/components/ui/LineIcon";
import { FLEET } from "@/lib/data/fleet";
import { cn } from "@/lib/utils/cn";
import styles from "./FleetShowcase.module.css";

/**
 * Home fleet (v3): one card per vehicle with a real photo, in a scroll-snap
 * full-bleed rail (100vw, no side padding; native scroll, touch and keyboard)
 * that loops forever: three copies of the list, recentred on the middle one
 * after every scroll. Card: name in a notched tab cut
 * into the bottom of the photo, passengers and bags from FLEET, full-width
 * gold "View vehicle" to its card on /fleet. No prices, no curb line, no
 * own-fleet / partner tag (client feedback 4-dec; `partner` stays as data).
 * Vehicles without a real photo yet are named in the note only.
 *
 * Autoplay: one card every AUTOPLAY_MS. It waits
 * while the pointer is over the section, focus is inside it, the rail is off
 * screen, the tab is hidden or the visitor just touched the rail; it never
 * starts under prefers-reduced-motion. The pause/play disc (WCAG 2.2.2) and
 * the prev/next discs stay available on every width.
 */
const STAGED = FLEET.filter((v) => hasPhoto(v.image));
const TEXT_ONLY = FLEET.filter((v) => !hasPhoto(v.image));

/** Copies of the list in the rail; the view stays in the middle one (infinite loop). */
const COPIES = 3;
const MIDDLE = 1;

const AUTOPLAY_MS = 5000;
/** After a touch or a manual step, wait this long before moving again. */
const IDLE_AFTER_INPUT_MS = 8000;

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduce(onChange: () => void) {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getReduce = () => window.matchMedia(REDUCE_QUERY).matches;
/** Server and first paint: treat as reduced (nothing moves before hydration). */
const getReduceServer = () => true;

export default function FleetShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const reduce = useSyncExternalStore(subscribeReduce, getReduce, getReduceServer);
  /** null = no choice yet: autoplay unless reduced motion. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduce;

  // Transient reasons to hold still, read by the timer (no re-render needed).
  const hold = useRef({ hover: false, focus: false, visible: false, lastInput: 0 });

  /** Width of one copy of the list (the rail holds COPIES copies). */
  const setWidth = (el: HTMLElement) => el.scrollWidth / COPIES;

  /** Keep the view inside the middle copy: jump one copy back/forward, instantly (same frame, same snap point). */
  const recentre = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const w = setWidth(el);
    if (!w) return;
    if (el.scrollLeft < w * 0.5) el.scrollTo({ left: el.scrollLeft + w, behavior: "instant" });
    else if (el.scrollLeft >= w * 1.5) el.scrollTo({ left: el.scrollLeft - w, behavior: "instant" });
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    const el = railRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const smooth = !window.matchMedia(REDUCE_QUERY).matches;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: smooth ? "smooth" : "auto" });
  }, []);

  const manualStep = (dir: 1 | -1) => {
    hold.current.lastInput = Date.now();
    step(dir);
  };

  // Infinite loop: start on the middle copy, recentre once each scroll settles.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    el.scrollTo({ left: setWidth(el), behavior: "instant" });
    let t = 0;
    const settle = () => {
      window.clearTimeout(t);
      t = window.setTimeout(recentre, 140);
    };
    const supportsEnd = "onscrollend" in window;
    el.addEventListener(supportsEnd ? "scrollend" : "scroll", supportsEnd ? recentre : settle);
    const ro = new ResizeObserver(recentre);
    ro.observe(el);
    return () => {
      window.clearTimeout(t);
      el.removeEventListener(supportsEnd ? "scrollend" : "scroll", supportsEnd ? recentre : settle);
      ro.disconnect();
    };
  }, [recentre]);

  // Visibility of the rail: autoplay only while it is on screen.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      hold.current.visible = entry.isIntersecting;
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const h = hold.current;
      if (h.hover || h.focus || !h.visible || document.hidden) return;
      if (Date.now() - h.lastInput < IDLE_AFTER_INPUT_MS) return;
      step(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, step]);

  return (
    <div
      ref={rootRef}
      className={styles.layout}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hold.current.hover = true;
      }}
      onPointerLeave={() => {
        hold.current.hover = false;
      }}
      onFocus={() => {
        hold.current.focus = true;
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) hold.current.focus = false;
      }}
    >
      <header className={styles.head} data-reveal="">
        <Kicker icon="car" tone="dark">
          Our fleet
        </Kicker>
        <Heading level="h2" id="fleet-title" className={styles.title}>
          The right car for the trip
        </Heading>
        <p className={styles.lead}>
          Our own sedans, S-Class, SUVs, Escalade IQL and Sprinters. Larger groups and limousines through partner
          operators we work with.
        </p>
      </header>

      <ul
        ref={railRef}
        id="home-fleet-rail"
        className={styles.rail}
        aria-label="Vehicles"
        tabIndex={0}
        data-reveal=""
        onPointerDown={() => {
          hold.current.lastInput = Date.now();
        }}
        onWheel={() => {
          hold.current.lastInput = Date.now();
        }}
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          STAGED.map((v) => {
            // Only the middle copy is real; the copies on each side are visual
            // only (inert: no focus, no duplicate links for screen readers).
            const clone = copy !== MIDDLE;
            const titleId = clone ? undefined : `home-fleet-${v.slug}`;
            return (
              <li key={`${copy}-${v.slug}`} className={styles.slide} inert={clone} aria-hidden={clone || undefined}>
                <article className={styles.card} aria-labelledby={titleId}>
                  <div className={styles.media}>
                    <FleetPhoto vehicle={v} sizes="(min-width: 900px) 340px, 80vw" badge={false} />
                    <h3 id={titleId} className={styles.nameTab}>
                      {v.name}
                    </h3>
                  </div>
                  <ul className={styles.specs}>
                    <li>
                      <LineIcon name="users" size={18} className={styles.specIcon} />
                      <span>
                        <b className="tabular">{v.passengers}</b> passengers
                      </span>
                    </li>
                    <li>
                      <LineIcon name="bag" size={18} className={styles.specIcon} />
                      <span>
                        <b className="tabular">{v.bags}</b> {v.bags === "1" ? "bag" : "bags"}
                      </span>
                    </li>
                  </ul>
                  <Button href={`/fleet#${v.slug}`} variant="primary" size="md" block className={styles.cta}>
                    View vehicle<span className="srOnly">: {v.name}</span>
                  </Button>
                </article>
              </li>
            );
          }),
        )}
      </ul>

      <div className={styles.foot}>
        <p className={styles.note}>
          {TEXT_ONLY.length ? <>Also available: {listNames(TEXT_ONLY.map((v) => v.name))}. </> : null}
          <Link href="/fleet" className={styles.noteLink}>
            See the full fleet
          </Link>
        </p>
        <div className={styles.nav}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => setChoice(!playing)}
            aria-controls="home-fleet-rail"
            aria-pressed={!playing}
            aria-label={playing ? "Pause the vehicle carousel" : "Play the vehicle carousel"}
          >
            <span className={cn(styles.playIcon, playing ? styles.isPause : styles.isPlay)} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => manualStep(-1)}
            aria-controls="home-fleet-rail"
            aria-label="Previous vehicles"
          >
            <ArrowIcon size={16} className={cn(styles.navArrow, styles.navPrev)} />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => manualStep(1)}
            aria-controls="home-fleet-rail"
            aria-label="Next vehicles"
          >
            <ArrowIcon size={16} className={cn(styles.navArrow, styles.navNext)} />
          </button>
        </div>
      </div>
    </div>
  );
}

/** "A", "A and B", "A, B and C". */
function listNames(names: string[]) {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
