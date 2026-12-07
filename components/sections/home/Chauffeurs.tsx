import Image from "next/image";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import GoogleIcon from "@/components/ui/GoogleIcon";
import Kicker from "@/components/ui/Kicker";
import LineIcon, { type LineIconName } from "@/components/ui/LineIcon";
import ReviewQuote from "@/components/ui/ReviewQuote";
import { siteConfig } from "@/lib/site-config";
import styles from "./Chauffeurs.module.css";

const S = "/images/photos/session/";

/** Facts from the Intake (same wording as lib/content/company.ts). */
const FACTS: { icon: LineIconName; text: string }[] = [
  { icon: "clock", text: "24/7 office, replies in minutes" },
  { icon: "users", text: "Many chauffeurs with six to eight years at Infinity, several bilingual" },
  { icon: "shield", text: "Experienced with security procedures at government buildings" },
];

/**
 * Google reviews about the chauffeurs and the office (the section's topic),
 * looked up by author in reviews.json. Chauffeur names are scrubbed to
 * "[our chauffeur]" until the client clears them (spec §10).
 */
const REVIEW_AUTHORS = [
  "Elizabeth Orama",
  "Marie Arana",
  "Ferne Rothstein",
  "Carla Hall",
  "Jeremy Smith",
  "Philip Taylor",
];

/**
 * Chauffeurs and office (spec §3.6). Text on the left, the photo on the right,
 * inside the ivory band (feedback 7 dic: no longer crossing into the oxblood
 * band above), then a full-width
 * band of Google reviews with the rating summary (feedback 7 dic: tidier
 * layout, more Google reviews). Memberships have their own section.
 */
export default function Chauffeurs() {
  const { reviews } = siteConfig;
  return (
    <div className={styles.layout}>
      <figure className={styles.cross}>
        <div className={styles.crossFrame}>
          <Image
            src={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0121.webp`}
            alt="Infinity chauffeurs in dark suits beside a row of black Cadillac Escalades"
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
            className={styles.img}
          />
        </div>
      </figure>

      <div className={styles.text} data-reveal="">
        <Kicker icon="users">Chauffeurs &amp; office</Kicker>
        <Heading level="h2" id="chauffeurs-title" className={styles.title}>
          The office answers. The chauffeur is already there.
        </Heading>
        <ul className={styles.facts}>
          {FACTS.map((f) => (
            <li key={f.text}>
              <span className={styles.factIcon} aria-hidden="true">
                <LineIcon name={f.icon} size={20} />
              </span>
              {f.text}
            </li>
          ))}
        </ul>
        <Button href="/safety-professional-chauffeurs" variant="primary" size="lg" arrow className={styles.cta}>
          Meet the team
        </Button>
      </div>

      <section className={styles.reviews} aria-labelledby="chauffeurs-reviews-title" data-reveal="">
        <header className={styles.reviewsHead}>
          <h3 id="chauffeurs-reviews-title" className={styles.reviewsTitle}>
            What riders say about our chauffeurs
          </h3>
          <p className={styles.summary}>
            <GoogleIcon size={22} />
            <b className="tabular">{reviews.googleRating}</b>
            <span className={styles.summaryStars} aria-hidden="true">
              ★★★★★
            </span>
            <span>
              <span className="tabular">{reviews.googleCount}</span> Google reviews
            </span>
            <a href={reviews.google} target="_blank" rel="noopener noreferrer" className={styles.allReviews}>
              See all<span className="srOnly"> {reviews.googleCount} reviews on Google (opens in a new tab)</span>
            </a>
          </p>
        </header>
        <ul className={styles.reviewGrid} aria-label="Google reviews">
          {REVIEW_AUTHORS.map((author) => (
            <li key={author}>
              <ReviewQuote author={author} size="small" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
