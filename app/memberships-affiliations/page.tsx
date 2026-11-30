import MembershipGrid from "@/components/sections/company/MembershipGrid";
import blocks from "@/components/sections/company/blocks.module.css";
import Faq from "@/components/sections/shared/Faq";
import PageHero from "@/components/sections/shared/PageHero";
import type { LineIconName } from "@/components/ui/LineIcon";
import Section from "@/components/ui/Section";
import { MEMBERSHIPS } from "@/lib/content/company";
import { getPage, pageMetadata } from "@/lib/seo/pages";

const PATH = "/memberships-affiliations";

export const metadata = pageMetadata(PATH);

/** One kicker icon per membership group, in the content order. */
const GROUP_ICONS: LineIconName[] = ["award", "users", "pin", "star"];

/** Operating authority on the quiet band (the onyx hero sits right above), the 18 memberships in their
 *  four groups as cards on ivory (official logos pending). */
export default function Page() {
  const page = getPage(PATH);
  const count = MEMBERSHIPS.groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow={`Operating authority · ${count} memberships`}
        title={page.h1}
        lead={MEMBERSHIPS.lead}
        image="/images/photos/session/infinity-limo-washington-dc-mercedes-s-class-car-service-0702.webp"
        imageAlt="Black Mercedes-Benz S-Class parked beside a brick wall"
      />
      <Section tone="quiet" aria-labelledby="credentials-title">
        <MembershipGrid
          id="credentials-title"
          icon="shield"
          kicker="Operating authority"
          title="Identifiers you can verify"
          lead="Regulatory numbers are operating information, not endorsements."
          items={MEMBERSHIPS.credentials}
        />
      </Section>
      <Section tone="ivory">
        <div className={blocks.bands}>
          {MEMBERSHIPS.groups.map((g, i) => (
            <MembershipGrid
              key={g.id}
              id={g.id}
              icon={GROUP_ICONS[i % GROUP_ICONS.length]}
              kicker={g.eyebrow}
              title={g.title}
              lead={g.lead}
              items={g.items}
            />
          ))}
          <Faq title="Credentials & Memberships FAQ" items={MEMBERSHIPS.faq} />
        </div>
      </Section>
    </main>
  );
}
