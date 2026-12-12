import Image from "next/image";
import QuoteWidget from "@/components/booking/QuoteWidget";
import { TripPointsProvider } from "@/components/booking/TripPoints";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import HomeCollage from "./HomeCollage";
import Memberships from "./Memberships";
import LineIcon from "@/components/ui/LineIcon";
import { siteConfig } from "@/lib/site-config";
import styles from "./HomeBooking.module.css";

const S = "/images/photos/session/";

/** Text on the badge ring: only facts we have (no founding year in site-config). */
const RING = "CHAUFFEURED IN WASHINGTON DC · 24/7 OFFICE · ";

/**
 * The ivory sheet that rises over the hero (home v3): large top radius and a
 * centred notch holding a rotating text badge (gold disc + arrow to #quote).
 * Inside: photo collage + gold contact card | quote card with QuoteWidget
 * (step 1, same API as before), then the credentials card (Memberships).
 * Once pickup and drop-off are both picked from Google, the collage gives
 * way to a map of the trip (HomeCollage + TripPoints).
 */
export default function HomeBooking() {
  const { phone } = siteConfig;

  return (
    <section id="quote" className={styles.sheet} data-tone="ivory" aria-labelledby="quote-title">
      <div className={styles.notch} aria-hidden="true">
        <svg viewBox="0 0 240 73" className={styles.bump} preserveAspectRatio="none" focusable="false">
          {/* Circle r72 with two r24 concave fillets onto the sheet edge (y 72). */}
          <path d="M0 72H29.49A24 24 0 0 0 52.12 56A72 72 0 0 1 187.88 56A24 24 0 0 0 210.51 72H240V73H0Z" />
        </svg>
      </div>
      <a href="#quote-title" className={styles.badge}>
        <span className="srOnly">Go to the quote form</span>
        <svg viewBox="0 0 120 120" className={styles.ring} aria-hidden="true" focusable="false">
          <defs>
            <path id="home-badge-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <text>
            <textPath href="#home-badge-ring" textLength="288" lengthAdjust="spacing">
              {RING}
            </textPath>
          </text>
        </svg>
        <span className={styles.disc} aria-hidden="true">
          <ArrowIcon size={18} className={styles.discArrow} />
        </span>
      </a>

      <div className={`container ${styles.inner}`}>
        <TripPointsProvider>
          <div className={styles.booking}>
            <HomeCollage className={styles.collage}>
              <div className={styles.photoMain}>
                <Image
                  src={`${S}infinity-limo-mercedes-s-class-tall-0018.webp`}
                  alt="Black Mercedes-Benz S-Class at the Waldorf Astoria entrance in Washington DC"
                  fill
                  sizes="(min-width: 1100px) 520px, (min-width: 900px) 42vw, 100vw"
                  className={styles.img}
                />
              </div>
              <div className={styles.photoSmall}>
                <Image
                  src={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0724.webp`}
                  alt="Infinity chauffeurs beside black Cadillac Escalades"
                  fill
                  sizes="(min-width: 900px) 220px, 40vw"
                  className={styles.img}
                />
              </div>
              <a href={`tel:${phone.tel}`} className={styles.contact}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <LineIcon name="phone" size={20} />
                </span>
                <span className={styles.contactText}>
                  <span className={styles.contactLabel}>24/7 office</span>
                  <span className={styles.contactPhone}>{phone.display}</span>
                </span>
              </a>
            </HomeCollage>

            <div className={styles.card}>
              <header className={styles.head}>
                <Kicker icon="calendar">Request a quote</Kicker>
                <Heading level="h2" id="quote-title" className={styles.title}>
                  Book your chauffeur
                </Heading>
                <p className={styles.lead}>
                  Start with the trip. Vehicle, contact details and review come next, and the office replies with your
                  quote.
                </p>
              </header>
              <QuoteWidget variant="home" tone="light" />
            </div>
          </div>
        </TripPointsProvider>
        <Memberships />
      </div>
    </section>
  );
}
