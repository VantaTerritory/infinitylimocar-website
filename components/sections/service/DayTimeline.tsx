import type { ReactNode } from "react";
import type { Item } from "@/lib/content/services/types";
import { cn } from "@/lib/utils/cn";
import Head from "./Head";
import styles from "./DayTimeline.module.css";

/**
 * The day, in order: a vertical line with a mark per moment, each moment a
 * paper card (home v3). On the oxblood band (occasion) or the quiet band
 * (Arlington: no gold, onyx marks, a stone line).
 */
export default function DayTimeline({
  title,
  items,
  note,
  quiet = false,
  kicker = "The day",
}: {
  title: string;
  items: readonly Item[];
  note?: string;
  quiet?: boolean;
  kicker?: ReactNode;
}) {
  return (
    <div className={cn(styles.layout, quiet && styles.quiet)}>
      <div className={styles.side}>
        <Head id="day-title" kicker={kicker} icon="clock" title={title} />
        {note ? <p className={styles.note}>{note}</p> : null}
      </div>
      <ol className={styles.list} data-reveal-stagger="">
        {items.map((s) => (
          <li key={s.title} className={styles.item}>
            <div className={styles.card}>
              <h3 className={styles.itemTitle}>{s.title}</h3>
              <p className={styles.text}>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
