import Image from "next/image";
import { AREA_MAP_PLACES } from "@/lib/data/area-maps";
import styles from "./AreaMap.module.css";

export type AreaKey = keyof typeof AREA_MAP_PLACES;

/** The map and its marked places; fills a positioned 4:3 parent. */
export default function AreaMapArt({ area }: { area: AreaKey }) {
  return (
    <>
      <Image src={`/images/maps/area-${area}.svg`} alt="" fill unoptimized className={styles.img} />
      {AREA_MAP_PLACES[area].map((p) => (
        <span key={p.name} className={styles.place} data-side={p.side} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <span className={styles.placeLabel}>{p.name}</span>
        </span>
      ))}
    </>
  );
}

/**
 * Area pages: the same map as the home card, on its own beside the page's
 * list of places. Decorative for assistive tech (the list is the content).
 */
export function AreaMapPanel({ area, label }: { area: AreaKey; label: string }) {
  return (
    <div className={styles.panel} role="img" aria-label={label} data-reveal="">
      <span className={styles.fill} aria-hidden="true">
        <AreaMapArt area={area} />
      </span>
    </div>
  );
}
