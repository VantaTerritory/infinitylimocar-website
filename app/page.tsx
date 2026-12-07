import Chauffeurs from "@/components/sections/home/Chauffeurs";
import AreaCards from "@/components/sections/home/AreaCards";
import Closing from "@/components/sections/home/Closing";
import FleetShowcase from "@/components/sections/home/FleetShowcase";
import Hero from "@/components/sections/home/Hero";
import HomeBooking from "@/components/sections/home/HomeBooking";
import MeetPoints from "@/components/sections/home/MeetPoints";
import Memberships from "@/components/sections/home/Memberships";
import ServiceIndex from "@/components/sections/home/ServiceIndex";
import Section from "@/components/ui/Section";
import { SERVICE_CARDS } from "@/lib/data/services";
import { pageMetadata } from "@/lib/seo/pages";
import styles from "./page.module.css";

export const metadata = pageMetadata("/");

/** Home v3: hero film → ivory sheet with the booking card and stats (notch
 *  badge) → services (order: lib/data/services.ts) + areas → fleet cards →
 *  airports → chauffeurs → credentials & memberships → closing. */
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
          rows={SERVICE_CARDS}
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
      <Section tone="quiet" aria-labelledby="memberships-title">
        <Memberships />
      </Section>
      <Closing />
    </main>
  );
}
