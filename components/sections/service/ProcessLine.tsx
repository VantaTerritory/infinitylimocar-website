import type { ReactNode } from "react";
import CurbLine from "@/components/ui/CurbLine";
import type { Item } from "@/lib/content/services/types";
import Head from "./Head";
import styles from "./ProcessLine.module.css";

/**
 * The process (business / index): steps hanging from one curb line, a node
 * each, every step a paper card (home v3). Order reads left to right (top to
 * bottom on mobile); no numbered boxes. Sits on the onyx band.
 */
export default function ProcessLine({
  title,
  items,
  note,
  kicker = "How it works",
}: {
  title: string;
  items: readonly Item[];
  note?: string;
  kicker?: ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <Head id="process-title" kicker={kicker} icon="route" title={title} />
      <div className={styles.track}>
        <CurbLine className={styles.line} />
        <ol className={styles.steps} data-reveal-stagger="">
          {items.map((s) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.node} aria-hidden="true" />
              <div className={styles.card}>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.text}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {note ? <p className={styles.note}>{note}</p> : null}
    </div>
  );
}
