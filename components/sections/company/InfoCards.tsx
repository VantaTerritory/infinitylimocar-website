import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import LineIcon, { type LineIconName } from "@/components/ui/LineIcon";
import type { InfoItem } from "@/lib/content/company";
import { cn } from "@/lib/utils/cn";
import styles from "./blocks.module.css";

/**
 * Light cards (home v3): paper surface, soft border, radius card. Each card
 * leads with an onyx disc holding a gold line icon, or the step number when
 * `numbered`. Cards with `href` are whole-card links with the gold arrow disc.
 * They read the same on ivory, quiet and onyx bands.
 */
export default function InfoCards({
  items,
  icons,
  numbered = false,
  columns = 2,
  className,
}: {
  items: readonly InfoItem[];
  /** One icon per item, in order (falls back to the last one). */
  icons?: readonly LineIconName[];
  numbered?: boolean;
  columns?: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <ul
      className={cn(styles.cards, columns === 3 && styles.cards3, columns === 1 && styles.cards1, className)}
      data-reveal-stagger=""
    >
      {items.map((item, i) => {
        const icon = icons?.[Math.min(i, icons.length - 1)];
        const mark = numbered ? (
          <span className={cn(styles.disc, styles.discNum)} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
        ) : icon ? (
          <span className={styles.disc} aria-hidden="true">
            <LineIcon name={icon} size={20} />
          </span>
        ) : null;
        const body = (
          <>
            {mark}
            <span className={styles.cardTitle}>
              {numbered ? <span className="srOnly">Step {i + 1}: </span> : null}
              {item.title}
            </span>
            <span className={styles.cardText}>{item.text}</span>
          </>
        );
        return (
          <li key={item.title} className={styles.cardItem}>
            {item.href ? (
              <Link href={item.href} className={cn(styles.card, styles.cardLink)}>
                {body}
                <span className={styles.go} aria-hidden="true">
                  <ArrowIcon size={13} />
                </span>
              </Link>
            ) : (
              <div className={styles.card}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
