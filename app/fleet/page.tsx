import FleetTable from "@/components/sections/fleet/FleetTable";
import HowWeChoose from "@/components/sections/fleet/HowWeChoose";
import VehicleGrid from "@/components/sections/fleet/VehicleGrid";
import { FLEET_FAQ, FLEET_INTRO } from "@/components/sections/fleet/content";
import Faq from "@/components/sections/shared/Faq";
import PageHero from "@/components/sections/shared/PageHero";
import Section from "@/components/ui/Section";
import { getPage, pageMetadata } from "@/lib/seo/pages";

const PATH = "/fleet";

export const metadata = pageMetadata(PATH);

/** v2 bands (spec §5.1): one list (FLEET), real session photos, uniform 3:2 crop. */
export default function Page() {
  const page = getPage(PATH);
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow="Fleet · Sedans to motorcoaches"
        title={page.h1}
        lead={FLEET_INTRO}
        image="/images/photos/session/infinity-limo-washington-dc-luxury-vehicle-fleet-0186.webp"
        imageAlt="Infinity fleet lined up: Mercedes-Benz S-Class, Cadillac, Mercedes EQ and Sprinter vans"
        caption="Infinity fleet · S-Class, Cadillac and Sprinters"
      />
      <VehicleGrid />
      <FleetTable />
      <HowWeChoose />
      <Section tone="ivory">
        <Faq title="Choosing the Right Vehicle" items={FLEET_FAQ} />
      </Section>
    </main>
  );
}
