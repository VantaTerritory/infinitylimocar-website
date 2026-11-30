"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
 * rail (native scroll, touch and keyboard; the prev/next discs only help on
 * desktop). Card: dark tag (own fleet / partner), name in a notched tab cut
 * into the bottom of the photo, passengers and bags from FLEET, full-width
 * gold "View vehicle" to its card on /fleet. No prices, no curb line.
 * Vehicles without a real photo yet (Maybach) are named in the note only.
 */
const STAGED = FLEET.filter((v) => hasPhoto(v.image));
const TEXT_ONLY = FLEET.filter((v) => !hasPhoto(v.image));

export default function FleetShowcase() {
  const railRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = railRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={styles.layout}>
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

      <ul ref={railRef} className={styles.rail} aria-label="Vehicles" tabIndex={0} data-reveal="">
        {STAGED.map((v) => (
          <li key={v.slug} className={styles.slide}>
            <article className={styles.card} aria-labelledby={`home-fleet-${v.slug}`}>
              <div className={styles.media}>
                <FleetPhoto vehicle={v} sizes="(min-width: 900px) 360px, 80vw" badge={false} />
                <span className={styles.tag}>{v.partner ? "Through a partner" : "Infinity fleet"}</span>
                <h3 id={`home-fleet-${v.slug}`} className={styles.nameTab}>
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
        ))}
      </ul>

      <div className={styles.foot}>
        <p className={styles.note}>
          {TEXT_ONLY.length ? <>Also through a partner: {TEXT_ONLY.map((v) => v.name).join(", ")}, on request. </> : null}
          <Link href="/fleet" className={styles.noteLink}>
            See the full fleet
          </Link>
        </p>
        <div className={styles.nav}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => step(-1)}
            disabled={edge.start}
            aria-label="Previous vehicles"
          >
            <ArrowIcon size={16} className={cn(styles.navArrow, styles.navPrev)} />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => step(1)}
            disabled={edge.end}
            aria-label="Next vehicles"
          >
            <ArrowIcon size={16} className={cn(styles.navArrow, styles.navNext)} />
          </button>
        </div>
      </div>
    </div>
  );
}
