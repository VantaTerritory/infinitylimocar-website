import type { ReactNode } from "react";
import type { LineIconName } from "@/components/ui/LineIcon";
import { cn } from "@/lib/utils/cn";
import Head from "./Head";
import styles from "./Story.module.css";

/**
 * Editorial text block: Kicker + H2 + paragraphs in one column, an aside (a
 * review, the office statement) in a paper card in the other.
 * `flip` puts the aside first on desktop.
 */
export default function Story({
  id,
  kicker,
  icon,
  title,
  body,
  aside,
  flip = false,
  className,
}: {
  id: string;
  kicker?: ReactNode;
  icon?: LineIconName;
  title: ReactNode;
  body: readonly string[];
  aside?: ReactNode;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(styles.layout, flip && styles.flip, !aside && styles.solo, className)}>
      <div className={styles.text}>
        <Head id={id} kicker={kicker} icon={icon} title={title} />
        <div className={styles.body} data-reveal="">
          {body.map((p) => (
            <p key={p} className={styles.p}>
              {p}
            </p>
          ))}
        </div>
      </div>
      {aside ? (
        <div className={styles.aside} data-reveal="">
          {aside}
        </div>
      ) : null}
    </div>
  );
}
