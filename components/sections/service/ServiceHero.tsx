import Image from "next/image";
import type { ReactNode } from "react";
import QuoteWidget from "@/components/booking/QuoteWidget";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import LineIcon from "@/components/ui/LineIcon";
import type { Photo } from "@/lib/content/services/types";
import type { QuotePreset } from "@/lib/data/quote";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import { cropClass } from "./crop";
import styles from "./ServiceHero.module.css";

/**
 * Hero of every service page (home v3 language), with the quote card in it.
 *  - split  (arrival, business, index): full-bleed B/W photo under an onyx
 *           scrim, Kicker + compact H1 + lead + gold CTA on the left, the
 *           paper quote card on the right. Its bottom hangs over the ivory
 *           sheet that rises after the hero (ServicePage `.sheet`).
 *  - full   (occasion): same, taller, the photo more open.
 *  - framed (quiet, and pages whose only photo is small): the photo sits in
 *           a rounded frame (never bled past 480px); text and card on the left.
 * Mobile: photo behind the text, the quote card below it on the band.
 * `actions` replaces the default CTAs (quiet: the phone first).
 */
export type HeroVariant = "split" | "full" | "framed";
export type HeroTone = "onyx" | "ivory" | "quiet";

export default function ServiceHero({
  variant,
  tone,
  eyebrow,
  title,
  lead,
  photo,
  preset,
  actions,
  frameRatio = "portrait",
}: {
  variant: HeroVariant;
  /** "quiet" keeps the stone band (Arlington); every other hero is onyx. */
  tone: HeroTone;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  photo: Photo;
  preset: QuotePreset;
  actions?: ReactNode;
  /** framed: 4:5 (default) or 3:2 for a small landscape source. */
  frameRatio?: "portrait" | "landscape";
}) {
  const quiet = tone === "quiet";
  const dark = !quiet;
  const framed = variant === "framed";
  const sizes = framed
    ? frameRatio === "landscape"
      ? "(min-width: 1000px) 480px, 100vw"
      : // A 4:5 frame over a wide source shows a vertical slice: request by its height.
        "(min-width: 1000px) 900px, 100vw"
    : "100vw";

  return (
    <section
      data-tone={dark ? "onyx" : "quiet"}
      className={cn(
        styles.hero,
        styles[variant],
        quiet ? styles.quiet : styles.onyx,
        framed && frameRatio === "landscape" && styles.wideFrame
      )}
      aria-labelledby="page-title"
    >
      <figure className={cn(styles.media, framed && frameRatio === "landscape" && styles.landscape)}>
        <div className={styles.frame}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            loading="eager"
            sizes={sizes}
            className={cn(styles.img, cropClass(photo.crop), photo.bw && "bw")}
            data-parallax="top"
          />
        </div>
        {photo.credit && !framed ? (
          <figcaption className={styles.credit}>
            <a href={photo.credit.href} target="_blank" rel="noopener noreferrer">
              Photo: {photo.credit.author}, {photo.credit.license}
              <span className="srOnly"> (opens in a new tab)</span>
            </a>
          </figcaption>
        ) : null}
      </figure>

      <div className={cn("container", styles.inner)}>
        <div className={styles.content}>
          {eyebrow ? (
            <Kicker icon="pin" tone={dark ? "dark" : "light"} className={styles.kicker}>
              {eyebrow}
            </Kicker>
          ) : null}
          <Heading level="h1" id="page-title" className={styles.title}>
            {title}
          </Heading>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.actions}>
            {actions ?? (
              <>
                <Button href="#quote" variant="primary" size="lg" arrow>
                  {siteConfig.cta.availability}
                </Button>
                <Button href={`tel:${siteConfig.phone.tel}`} variant="outline" tone={dark ? "dark" : "light"} size="lg">
                  {siteConfig.cta.call}
                </Button>
              </>
            )}
          </div>
          {quiet ? null : <Facts />}
        </div>

        <aside id="quote" className={styles.card} aria-labelledby="quote-title">
          <header className={styles.cardHead}>
            <Kicker icon="calendar">Request a quote</Kicker>
            <h2 id="quote-title" className={styles.cardTitle}>
              Start with the trip
            </h2>
          </header>
          <QuoteWidget variant="page" preset={preset} tone="light" className={styles.widget} />
        </aside>
      </div>
    </section>
  );
}

/** The home hero's dispatch facts (site-config only), compact. */
function Facts() {
  const { reviews, credentials } = siteConfig;
  return (
    <ul className={styles.facts} aria-label="Why Infinity">
      <li>
        <LineIcon name="clock" size={22} className={styles.factIcon} />
        <span>
          <strong>24/7 office</strong>
          <span>Replies in minutes</span>
        </span>
      </li>
      <li>
        <LineIcon name="star" size={22} className={styles.factIcon} />
        <span>
          <strong>{reviews.googleRating} on Google</strong>
          <span>{reviews.googleCount} reviews</span>
        </span>
      </li>
      <li>
        <LineIcon name="shield" size={22} className={styles.factIcon} />
        <span>
          <strong>Licensed operator</strong>
          <span>USDOT {credentials.usdot}</span>
        </span>
      </li>
    </ul>
  );
}
