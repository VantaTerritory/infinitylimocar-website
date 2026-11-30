import Chauffeurs from "@/components/sections/home/Chauffeurs";
import AreaCards from "@/components/sections/home/AreaCards";
import Closing from "@/components/sections/home/Closing";
import FleetShowcase from "@/components/sections/home/FleetShowcase";
import Hero from "@/components/sections/home/Hero";
import HomeBooking from "@/components/sections/home/HomeBooking";
import MeetPoints from "@/components/sections/home/MeetPoints";
import ServiceIndex, { type IndexRow } from "@/components/sections/home/ServiceIndex";
import Section from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo/pages";
import styles from "./page.module.css";

export const metadata = pageMetadata("/");

const S = "/images/photos/session/";

/** Service index rows (spec §3.3): one concrete fact each, real photos. */
const SERVICES: IndexRow[] = [
  {
    name: "Airports & private aviation",
    fact: "Meet & greet at DCA, IAD, BWI and the FBO lobby",
    href: "/airport-pick-and-drop-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-0299.webp`, alt: "Black Cadillac Escalade by a covered walkway" },
  },
  {
    name: "Corporate & executive",
    fact: "One team for assistants, roadshows and accounts",
    href: "/corporate-travel-services-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-mercedes-s-class-car-service-0129.webp`, alt: "Black executive sedan at a columned entrance" },
  },
  {
    name: "Hourly & point-to-point",
    fact: "A car that waits, or one direct ride",
    href: "/hourly-as-directed-chauffeur-service",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-waldorf-astoria-0612.webp`, alt: "Black Cadillac Escalade IQ parked at a hotel entrance" },
  },
  {
    name: "Weddings, prom & wine tours",
    fact: "Arrivals and waits timed with your planner",
    href: "/wedding-transportation-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-professional-chauffeur-service-0798.webp`, alt: "Bride and groom walking toward a black SUV" },
  },
  {
    name: "Groups & shuttles",
    fact: "Sprinters to motorcoaches, one dispatch",
    href: "/group-transportation-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-sprinter-van-transportation-exterior-0137.webp`, alt: "Black Mercedes-Benz Sprinter van under trees" },
  },
  {
    name: "Arlington Cemetery & funerals",
    fact: "Quiet, punctual service for families",
    href: "/arlington-cemetery-professional-funeral-transportation-in-washington-dc",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-scenic-0024.webp`, alt: "Two black SUVs parked before a columned building" },
  },
];

/** Home v3: hero film → ivory sheet with the booking card and stats (notch
 *  badge) → services + areas → fleet cards → airports → chauffeurs → closing. */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <HomeBooking />
      <Section tone="quiet" aria-labelledby="services-title">
        <ServiceIndex
          kicker="Our services"
          title="Where we drive you"
          lead="From one airport pickup to a motorcoach program, every trip runs through the same 24/7 office."
          rows={SERVICES}
        />
        <AreaCards />
      </Section>
      <Section tone="onyx" aria-labelledby="fleet-title">
        <FleetShowcase />
      </Section>
      <Section tone="oxblood" className={styles.airports} aria-labelledby="airports-title">
        <MeetPoints />
      </Section>
      <Section tone="ivory" aria-labelledby="chauffeurs-title">
        <Chauffeurs />
      </Section>
      <Closing />
    </main>
  );
}
