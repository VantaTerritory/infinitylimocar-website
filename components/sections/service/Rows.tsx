import Link from "next/link";
import type { ReactNode } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import type { LineIconName } from "@/components/ui/LineIcon";
import type { Item } from "@/lib/content/services/types";
import { cn } from "@/lib/utils/cn";
import Head from "./Head";
import styles from "./Rows.module.css";

/**
 * Typical trips / who books (home v3): Kicker + H2 on the left, the items on
 * the right.
 *  - rows    : one paper card holding ruled rows (title + one line). Rows
 *              with `href` are whole-row links: the hover fill sits inside
 *              the row and a gold arrow disc marks them.
 *  - columns : the items as small paper cards, two per line.
 * Cards stay paper on every band (light cards on onyx for contrast).
 */
export default function Rows({
  id,
  kicker,
  icon,
  title,
  lead,
  items,
  layout = "rows",
  aside,
  className,
}: {
  id: string;
  kicker?: ReactNode;
  icon?: LineIconName;
  title: ReactNode;
  lead?: ReactNode;
  items: readonly Item[];
  layout?: "rows" | "columns";
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(styles.layout, className)}>
      <div className={styles.side}>
        <Head id={id} kicker={kicker} icon={icon} title={title} lead={lead} />
        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
      <ul className={cn(layout === "columns" ? styles.columns : styles.list)} data-reveal-stagger="">
        {items.map((item) => {
          const body = (
            <>
              <span className={styles.title}>{item.title}</span>
              <span className={styles.text}>{item.text}</span>
              {item.href ? (
                <span className={styles.go} aria-hidden="true">
                  <ArrowIcon size={12} />
                </span>
              ) : null}
            </>
          );
          return (
            <li key={item.title} className={styles.item}>
              {item.href ? (
                <Link href={item.href} className={cn(styles.row, styles.link)}>
                  {body}
                </Link>
              ) : (
                <div className={styles.row}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
