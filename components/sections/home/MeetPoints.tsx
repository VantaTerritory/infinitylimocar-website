import Link from "next/link";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import ReviewQuote from "@/components/ui/ReviewQuote";
import styles from "./MeetPoints.module.css";

/**
 * "Where your chauffeur waits" (spec §3.5): the dispatch board, rows not
 * boxes. Meeting points from the Intake via the feedback; Union Station's
 * exact point is pending with the client, so its row does not name one.
 * Reused by the Arrival archetype in the service-page pass.
 */
export const MEET_POINTS = [
  { code: "DCA", name: "Reagan National", point: "Baggage claim, with a name sign", href: "/dca-airport-limousine-car-service" },
  { code: "IAD", name: "Washington Dulles", point: "Arrivals hall, with a name sign", href: "/iad-airport-limo-car-service" },
  { code: "BWI", name: "BWI Marshall", point: "Baggage claim, with a name sign", href: "/bwi-airport-limo-car-service" },
  { code: "FBO", name: "Private aviation", point: "Inside the FBO lobby", href: "/private-aviation-fbo-transportation" },
  { code: "WAS", name: "Union Station", point: "Meeting point sent with your confirmation", href: "/washington-union-station-car-service" },
] as const;

export default function MeetPoints() {
  return (
    <div className={styles.layout}>
      <header className={styles.head} data-reveal="">
        <Kicker icon="plane" tone="dark">
          Airports &amp; private aviation
        </Kicker>
        <Heading level="h2" id="airports-title" className={styles.title}>
          Where your chauffeur waits
        </Heading>
        <p className={styles.lead}>
          Send the flight number, or the FBO and tail number. We track the arrival.
        </p>
        <Button href="/airport-pick-and-drop-in-washington-dc" variant="primary" size="lg" arrow className={styles.cta}>
          Airport transfers
        </Button>
      </header>

      <ul className={styles.board} data-reveal-stagger="">
        {MEET_POINTS.map((m) => (
          <li key={m.code}>
            <Link href={m.href} className={styles.row}>
              <span className={styles.code}>{m.code}</span>
              <span className={styles.where}>
                <span className={styles.name}>{m.name}</span>
                <span className={styles.point}>{m.point}</span>
              </span>
              <span className={styles.go} aria-hidden="true">
                ↗
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <ReviewQuote
        className={styles.review}
        tone="dark"
        clamp
        author="Steve Howard"
        excerpt="One of the smoothest airport transfers I have ever experienced. [Our chauffeur] texted me when I landed at DCA and told me exactly where he would be and the type of vehicle and plate number."
      />
    </div>
  );
}
