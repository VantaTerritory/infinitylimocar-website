import Image from "next/image";
import type { ReactNode } from "react";
import Caption from "@/components/ui/Caption";
import type { LineIconName } from "@/components/ui/LineIcon";
import Section, { isDarkSection, type SectionTone } from "@/components/ui/Section";
import { cn } from "@/lib/utils/cn";
import BlockHead from "./BlockHead";
import styles from "./StoryPanel.module.css";

/**
 * Text column (Kicker + compact title + paragraphs + children) beside one real
 * photo in a rounded frame, side by side from 900px. `reverse` puts the photo
 * first. `caption` only for a verified place ("Place · Vehicle").
 */
export default function StoryPanel({
  id,
  tone = "ivory",
  icon,
  kicker,
  title,
  paragraphs = [],
  image,
  imageAlt,
  caption,
  bw = false,
  reverse = false,
  children,
}: {
  id: string;
  tone?: SectionTone;
  icon?: LineIconName;
  kicker?: ReactNode;
  title: ReactNode;
  paragraphs?: readonly string[];
  image: string;
  imageAlt: string;
  caption?: string;
  /** Color source shown B/W until converted in file (spec §2.4). */
  bw?: boolean;
  reverse?: boolean;
  children?: ReactNode;
}) {
  const dark = isDarkSection(tone);
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className={cn(styles.layout, reverse && styles.reverse)}>
        <div className={styles.text}>
          <BlockHead id={id} icon={icon} kicker={kicker} title={title} tone={dark ? "dark" : "light"} />
          {paragraphs.map((p) => (
            <p key={p} className={cn(styles.p, dark && styles.pDark)}>
              {p}
            </p>
          ))}
          {children}
        </div>
        <figure className={styles.photo} data-reveal="">
          <div className={styles.frame}>
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 900px) 50vw, 100vw" className={cn(styles.img, bw && "bw")} />
          </div>
          {caption ? (
            <Caption as="figcaption" tone={dark ? "dark" : "light"}>
              {caption}
            </Caption>
          ) : null}
        </figure>
      </div>
    </Section>
  );
}
