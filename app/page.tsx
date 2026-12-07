import Chauffeurs from "@/components/sections/home/Chauffeurs";
import AreaCards from "@/components/sections/home/AreaCards";
import Closing from "@/components/sections/home/Closing";
import FleetShowcase from "@/components/sections/home/FleetShowcase";
import Hero from "@/components/sections/home/Hero";
import HomeBooking from "@/components/sections/home/HomeBooking";
import MeetPoints from "@/components/sections/home/MeetPoints";
import ServiceIndex from "@/components/sections/home/ServiceIndex";
import Section from "@/components/ui/Section";
import { SERVICE_CARDS } from "@/lib/data/services";
import { pageMetadata } from "@/lib/seo/pages";

export const metadata = pageMetadata("/");

/** Home v3: hero film → ivory sheet with the booking card and stats (notch
 *  badge), credentials card under the quote card (feedback 7 dic) → services (order: lib/data/services.ts) + areas → fleet cards →
 *  airports → chauffeurs → closing. */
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
      <Section tone="oxblood" aria-labelledby="airports-title">
        <MeetPoints />
      </Section>
      <Section tone="ivory" aria-labelledby="chauffeurs-title">
        <Chauffeurs />
      </Section>
      <Closing />
    </main>
  );
}
