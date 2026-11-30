import LineIcon from "@/components/ui/LineIcon";
import { cn } from "@/lib/utils/cn";
import styles from "./Checklist.module.css";

/** Screening steps, planning items, expectations: one light card with ruled
 *  rows, each led by a small onyx disc with a gold check (home v3). */
export default function Checklist({
  items,
  columns = 1,
  className,
}: {
  items: readonly string[];
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={cn(styles.list, columns === 2 && styles.two, className)} data-reveal="">
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <span className={styles.tick} aria-hidden="true">
            <LineIcon name="check" size={14} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
