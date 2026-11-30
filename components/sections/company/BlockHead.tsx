import type { ReactNode } from "react";
import Heading, { type HeadingLevel } from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import type { LineIconName } from "@/components/ui/LineIcon";
import { cn } from "@/lib/utils/cn";
import styles from "./blocks.module.css";

/**
 * Section head in the home v3 language: Kicker (line icon + label) above a
 * compact Urbanist 600 title, optional lead and actions. `tone` follows the
 * band (dark = onyx/oxblood). `level` only changes the size (h1 for pages
 * without a PageHero, h3 for sub-blocks); the tag follows `as`.
 */
export default function BlockHead({
  id,
  icon,
  kicker,
  title,
  lead,
  tone = "light",
  level = "h2",
  as,
  align = "start",
  actions,
  className,
}: {
  id?: string;
  icon?: LineIconName;
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  level?: HeadingLevel;
  as?: "h1" | "h2" | "h3";
  align?: "start" | "center";
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(styles.head, align === "center" && styles.headCenter, tone === "dark" && styles.onDark, className)}
      data-reveal=""
    >
      {kicker && icon ? (
        <Kicker icon={icon} tone={tone}>
          {kicker}
        </Kicker>
      ) : null}
      <Heading level={level} as={as} id={id} className={cn(styles.title, level === "h3" && styles.titleSmall)}>
        {title}
      </Heading>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}
