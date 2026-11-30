import Image from "next/image";
import Link from "next/link";
import Caption from "@/components/ui/Caption";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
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
 * Chauffeurs and office (spec §3.6). Reviews here describe the chauffeur
 * without naming one: chauffeur names wait for the client's OK (spec §10).
 * Memberships stay text until the official logo files arrive.
 * The first photo crosses up into the oxblood band above (spec §3.1).
 */
export default function Chauffeurs() {
  const { reviews, memberships } = siteConfig;
  return (
    <div className={styles.layout}>
      <figure className={styles.cross} data-parallax="cross">
        <div className={styles.crossFrame}>
          <Image
            src={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0121.webp`}
            alt="Infinity chauffeurs in dark suits beside a row of black Cadillac Escalades"
            fill
            sizes="(min-width: 900px) 45vw, 100vw"
            className={styles.img}
          />
        </div>
      </figure>

      <div className={styles.left}>
        <figure className={styles.photo} data-reveal="">
          <div className={styles.photoFrame}>
            <Image
              src={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0279.webp`}
              alt="Three Infinity chauffeurs standing by their Cadillac Escalade ESVs"
              fill
              sizes="(min-width: 900px) 55vw, 100vw"
              className={styles.img}
            />
          </div>
          <Caption as="figcaption">Infinity chauffeurs · Cadillac Escalade ESV</Caption>
        </figure>

        <div className={styles.reviews} data-reveal="">
          <ul className={styles.reviewRail} aria-label="Google reviews">
            <li>
              <ReviewQuote author="Elizabeth Orama" size="small" />
            </li>
            <li>
              <ReviewQuote author="Carla Hall" size="small" />
            </li>
          </ul>
          <a href={reviews.google} target="_blank" rel="noopener noreferrer" className={styles.allReviews}>
            All {reviews.googleCount} reviews on Google
            <span className="srOnly"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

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

      <p className={styles.members}>
        Member of {memberships.map((m) => m.short).join(" · ")}.{" "}
        <Link href="/memberships-affiliations" className={styles.membersLink}>
          Memberships and credentials
        </Link>
      </p>
    </div>
  );
}
