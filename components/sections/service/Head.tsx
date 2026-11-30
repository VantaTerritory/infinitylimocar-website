import type { ReactNode } from "react";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import type { LineIconName } from "@/components/ui/LineIcon";
import { cn } from "@/lib/utils/cn";
import styles from "./Head.module.css";

/**
 * Section head of the service template (home v3): Kicker (line icon + label)
 * over a compact H2, optional lead and action. Colors follow the band through
 * `data-tone` (onyx/oxblood → ivory text, gold icon), so callers never pass a tone.
 */
export default function Head({
  id,
  kicker,
  icon = "route",
  title,
  lead,
  action,
  className,
}: {
  id?: string;
  kicker?: ReactNode;
  icon?: LineIconName;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn(styles.head, action ? styles.withAction : undefined, className)} data-reveal="">
      <div className={styles.text}>
        {kicker ? (
          <Kicker icon={icon} className={styles.kicker}>
            {kicker}
          </Kicker>
        ) : null}
        <Heading level="h2" id={id} className={styles.title}>
          {title}
        </Heading>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </header>
  );
}
