import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import { cn } from "@/lib/utils/cn";
import styles from "./ServiceIndex.module.css";

/**
 * Services as photo cards (home "Where we drive you", about, hub pages).
 *  - Head: title left, lead right on one baseline (desktop); stacked on mobile.
 *  - Desktop: 3-column grid, every card the same 4:3 real photo, name, one
 *    concrete fact. Tablet: 2 columns. Mobile: a horizontal scroll-snap rail
 *    (keeps the home short), next card peeking.
 *  - v3 (commercial cards): photo inside a paper card with a hairline border,
 *    name + fact below it and a gold arrow disc. Hover/focus: the card lifts
 *    2px and the photo eases in; nothing overlaps neighbouring sections.
 * The whole card is one link; the arrow disc sits beside the name, never in it.
 * `featured` (one per grid): spans two columns on desktop, its photo filling
 * the height of the row (home: Wine tours, see lib/data/services.ts).
 */
export interface IndexRow {
  name: string;
  fact: string;
  href: string;
  photo: { src: string; alt: string; className?: string };
  featured?: boolean;
}

export default function ServiceIndex({
  id = "services-title",
  title,
  lead,
  kicker,
  rows,
  className,
}: {
  id?: string;
  /** Optional icon eyebrow above the title (home). */
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  rows: readonly IndexRow[];
  className?: string;
}) {
  return (
    <div className={cn(styles.layout, className)}>
      <header className={styles.head} data-reveal="">
        <div className={styles.headText}>
          {kicker ? <Kicker icon="route">{kicker}</Kicker> : null}
          <Heading level="h2" id={id} className={styles.title}>
            {title}
          </Heading>
        </div>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </header>

      <ul className={styles.grid} data-reveal-stagger="">
        {rows.map((r) => (
          <li key={r.href} className={cn(styles.item, r.featured && styles.featured)}>
            <Link href={r.href} className={styles.card}>
              <span className={styles.media}>
                <Image
                  src={r.photo.src}
                  alt={r.photo.alt}
                  fill
                  sizes={r.featured ? "(min-width: 1100px) 860px, (min-width: 700px) 46vw, 78vw" : "(min-width: 1100px) 420px, (min-width: 700px) 46vw, 78vw"}
                  className={cn(styles.img, r.photo.className)}
                />
              </span>
              <span className={styles.body}>
                <span className={styles.nameRow}>
                  <span className={styles.name}>{r.name}</span>
                  <span className={styles.go} aria-hidden="true">
                    <ArrowIcon size={14} />
                  </span>
                </span>
                <span className={styles.fact}>{r.fact}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
