import type { ReactNode } from "react";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import type { LineIconName } from "@/components/ui/LineIcon";
import styles from "./BlogHeader.module.css";

/**
 * Onyx title band for the blog (index and posts). Unlike PageHero the title
 * runs wide and one step smaller: post titles are long (up to ~95 characters).
 * `rise` leaves room at the bottom for the media that the next block lifts
 * over the band edge.
 */
export default function BlogHeader({
  kicker,
  icon = "file",
  title,
  lead,
  rise = false,
  children,
}: {
  kicker: ReactNode;
  icon?: LineIconName;
  title: ReactNode;
  lead?: ReactNode;
  rise?: boolean;
  children?: ReactNode;
}) {
  return (
    <section data-tone="onyx" className={styles.band} aria-labelledby="page-title">
      <div className={`container ${styles.inner} ${rise ? styles.rise : ""}`}>
        <Kicker icon={icon} tone="dark">
          {kicker}
        </Kicker>
        <Heading level="h1" id="page-title" className={styles.title}>
          {title}
        </Heading>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
