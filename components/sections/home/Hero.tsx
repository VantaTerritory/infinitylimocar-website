import Image from "next/image";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import HeroMedia, { type HeroStill } from "@/components/ui/HeroMedia";
import Kicker from "@/components/ui/Kicker";
import LineIcon from "@/components/ui/LineIcon";
import { getPage } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import styles from "./Hero.module.css";

const S = "/images/photos/session/";

/**
 * Hero film: a 16 s edit of Mauricio's B/W "Infinity DC" ProRes master, told
 * as one trip: the fleet lined up at the National Archives, Escalades at the
 * curb, one pulls out, passes the Capitol, arrives at Union Station, and the
 * tail dissolves back into the first shot (no seam). Each shot is trimmed to
 * its steadiest stretch (shake measured with vidstabdetect on the top of the
 * frame, where nothing moves) and gets a slow push-in rendered at 4K so the
 * zoom never steps. No vidstab tripod mode (it tracks the passing cars).
 * 1920 (desktop) and 960 (mobile), muted; poster = first frame.
 * v5: the road shots were filmed through a car window with a speck of dirt
 * on it (a dark dot that wandered over the road, lower right). It is tracked
 * per frame and inpainted in both renditions; same encode settings, same
 * 492 frames, so the loop seam is untouched. The first shot never had it, so
 * the v4 poster stays.
 */
const STILLS: HeroStill[] = [
  {
    src: `${S}hero-infinity-dc-v4-poster.webp`,
    width: 1920,
    height: 1080,
    className: styles.still1,
  },
];

const VIDEO = {
  desktop: "/videos/hero-infinity-dc-v5-1920.mp4",
  mobile: "/videos/hero-infinity-dc-v5-960.mp4",
};

/** "Luxury Car Service &" / "Chauffeur Service" (two lines on desktop). */
function splitTitle(h1: string): [string, string] {
  const at = h1.indexOf("& ");
  return at === -1 ? [h1, ""] : [h1.slice(0, at + 1), h1.slice(at + 2)];
}

/**
 * Home hero v3: full-bleed B/W film, left-aligned compact H1 with a solid gold
 * CTA to the booking card (#quote) right below, a Google rating card top
 * right (desktop) and three dispatch facts along the bottom. The ivory sheet
 * of the next section rises over the bottom edge (HomeBooking, notch badge),
 * so the hero keeps that overlap free in its bottom padding.
 */
export default function Hero() {
  const [first, second] = splitTitle(getPage("/").h1);
  const { reviews, stats, credentials, phone } = siteConfig;

  return (
    <section className={styles.hero} data-tone="onyx" aria-labelledby="hero-title">
      <HeroMedia
        stills={STILLS}
        video={VIDEO}
        sizes="100vw"
        className={styles.media}
        controlClassName={styles.control}
      />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <Kicker icon="pin" tone="dark">
            Washington DC · Virginia · Maryland
          </Kicker>
          <Heading level="display" id="hero-title" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineIn}>{first}</span>
            </span>
            {second ? (
              <span className={styles.line}>
                <span className={styles.lineIn}>{second}</span>
              </span>
            ) : null}
          </Heading>
          <p className={styles.lead}>
            Airports, offices, occasions and groups across the capital region, run by one office that answers 24/7.
          </p>
          <div className={styles.actions}>
            <Button href="#quote" variant="primary" size="lg" arrow>
              {siteConfig.cta.plan}
            </Button>
            <Button href={`tel:${phone.tel}`} variant="outline" tone="dark" size="lg">
              {siteConfig.cta.call}
            </Button>
          </div>
        </div>

        <aside className={styles.card} aria-label="Google rating">
          <span className={styles.cardThumb}>
            <Image
              src={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0246.webp`}
              alt="Infinity chauffeurs beside their black Cadillac Escalades"
              fill
              sizes="132px"
              className={styles.cardImg}
            />
          </span>
          <span className={styles.cardBody}>
            <span className={styles.stars} aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <LineIcon key={i} name="star" size={14} />
              ))}
            </span>
            <span className={styles.cardRating}>
              <strong>{reviews.googleRating}</strong> on Google
            </span>
            <span className={styles.cardCount}>{reviews.googleCount} Google reviews</span>
            <a href={reviews.google} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
              Read the reviews
              <span className="srOnly"> (opens in a new tab)</span>
            </a>
          </span>
        </aside>

        <ul className={styles.benefits} aria-label="Why Infinity">
          <li>
            <LineIcon name="route" size={26} className={styles.benefitIcon} />
            <span>
              <strong>
                <span data-count="">{stats[0].value}</span> years
              </strong>
              <span>In DC, Virginia &amp; Maryland</span>
            </span>
          </li>
          <li>
            <LineIcon name="clock" size={26} className={styles.benefitIcon} />
            <span>
              <strong>24/7 office</strong>
              <span>Replies in minutes</span>
            </span>
          </li>
          <li>
            <LineIcon name="shield" size={26} className={styles.benefitIcon} />
            <span>
              <strong>Licensed operator</strong>
              <span>
                USDOT {credentials.usdot} · WMATC {credentials.wmatc}
              </span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
