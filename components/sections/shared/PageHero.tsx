import Image from "next/image";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import LineIcon, { type LineIconName } from "@/components/ui/LineIcon";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import styles from "./PageHero.module.css";

/**
 * Hero for the inner pages that are not service pages (fleet, company,
 * legal), in the home v3 language: a full-bleed B/W photo under an onyx
 * scrim, Kicker + compact H1 + lead and the two standard CTAs (gold pill with
 * the arrow disc, outline Call). Without `image` it is a plain onyx band.
 * The bottom edge carries the lip of the next band (`sheet`, ivory by
 * default) with the large top radius, so the content seems to rise over the
 * hero as on the home. The lip follows the next band's `data-tone` by itself
 * (quiet → stone, onyx/oxblood → no lip); `sheet` forces it when needed.
 * `caption` adds the "Place · Vehicle" chip; `imageClassName` tunes the crop
 * (or adds `bw`). Service pages use components/sections/service/ServiceHero.
 */
export default function PageHero({
  eyebrow = siteConfig.serviceArea,
  title,
  lead,
  image,
  imageAlt = "",
  imageClassName,
  caption,
  actions,
  sheet = "ivory",
  icon = "pin",
  children,
}: {
  /** Kept for callers written against v1; every hero is a band now. */
  layout?: "band";
  caption?: string;
  imageClassName?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** Replace the default Quote + Call buttons. Pass null to hide them. */
  actions?: ReactNode | null;
  /** Color of the band that follows (its rounded lip rises over the hero). */
  sheet?: "ivory" | "quiet" | "none";
  /** Kicker icon before the eyebrow. */
  icon?: LineIconName;
  children?: ReactNode;
}) {
  return (
    <section
      data-tone="onyx"
      className={cn(styles.band, image && styles.withImage, sheet !== "none" && styles.lipped, sheet === "quiet" && styles.lipQuiet)}
      aria-labelledby="page-title"
    >
      {image ? (
        <div className={styles.media}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            className={cn(styles.img, imageClassName)}
            data-parallax="top"
          />
          {caption ? (
            <p className={styles.caption}>
              <LineIcon name="pin" size={14} className={styles.captionIcon} />
              {caption}
            </p>
          ) : null}
        </div>
      ) : null}
      <div className={cn("container", styles.bandInner)}>
        <div className={styles.content}>
          {eyebrow ? (
            <Kicker icon={icon} tone="dark">
              {eyebrow}
            </Kicker>
          ) : null}
          <Heading level="h1" id="page-title" className={styles.title}>
            {title}
          </Heading>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          {actions === null ? null : (
            <div className={styles.actions}>
              {actions ?? (
                <>
                  <Button href="/get-a-quote" variant="primary" size="lg" arrow>
                    {siteConfig.cta.quote}
                  </Button>
                  <Button href={`tel:${siteConfig.phone.tel}`} variant="outline" tone="dark" size="lg">
                    {siteConfig.cta.call}
                  </Button>
                </>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
