import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./Section.module.css";

/**
 * v2 page band (spec §2.3, §8): full width, square edges, the background
 * changes from band to band. Replaces <Panel> for sections.
 *  - tone: onyx · ivory · oxblood (max one band per page) · quiet
 *  - bleed: no inner .container (the section lays out its own full-width media)
 *  - pad: "none" drops the vertical rhythm (hero, photo bands)
 * Text color and `data-tone` follow the tone, as with Panel.
 */
export type SectionTone = "onyx" | "ivory" | "oxblood" | "quiet";

export default function Section({
  tone = "ivory",
  as: Tag = "section",
  bleed = false,
  pad = "default",
  children,
  className,
  innerClassName,
  id,
  ...aria
}: {
  tone?: SectionTone;
  as?: ElementType;
  bleed?: boolean;
  pad?: "default" | "none";
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  return (
    <Tag
      id={id}
      data-tone={tone}
      className={cn(styles.section, styles[tone], pad === "none" && styles.flush, className)}
      {...aria}
    >
      {bleed ? children : <div className={cn("container", innerClassName)}>{children}</div>}
    </Tag>
  );
}

export const isDarkSection = (tone: SectionTone) => tone === "onyx" || tone === "oxblood";
