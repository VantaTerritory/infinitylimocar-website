import BlockHead from "@/components/sections/company/BlockHead";
import Checklist from "@/components/sections/company/Checklist";
import InfoCards from "@/components/sections/company/InfoCards";
import StoryPanel from "@/components/sections/company/StoryPanel";
import blocks from "@/components/sections/company/blocks.module.css";
import Faq from "@/components/sections/shared/Faq";
import PageHero from "@/components/sections/shared/PageHero";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { AFFILIATE } from "@/lib/content/company";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";

const PATH = "/affiliate-program";
const S = "/images/photos/session/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  const page = getPage(PATH);
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow="Affiliate & partner program"
        title={page.h1}
        lead={AFFILIATE.lead}
        image={`${S}motorcoach.webp`}
        imageAlt="Black full-size motorcoach parked on a road beside a lawn"
        imageClassName="bw"
        actions={
          <>
            <Button href="/contact" arrow>
              Contact partnerships
            </Button>
            <Button href={`tel:${siteConfig.phone.tel}`} variant="outline" tone="dark">
              {siteConfig.cta.call}
            </Button>
          </>
        }
      />
      <StoryPanel
        id="coordination-title"
        icon="route"
        kicker="Beyond the DMV"
        title="Built for responsible coordination"
        paragraphs={AFFILIATE.intro}
        image={`${S}groups-sprinter-lineup.webp`}
        imageAlt="Black Mercedes-Benz Sprinter vans lined up at a city curb beside a hotel tower"
        bw
      />
      <Section tone="quiet" aria-labelledby="share-title">
        <div className={blocks.split}>
          <BlockHead id="share-title" icon="file" kicker="What to send" title="Information for a meaningful review" />
          <InfoCards items={AFFILIATE.share} icons={["pin", "car", "shield"]} columns={1} />
        </div>
      </Section>
      <Section tone="onyx" aria-labelledby="process-title">
        <div className={blocks.stack}>
          <BlockHead id="process-title" icon="route" kicker="Three steps" title="How the introduction works" tone="dark" />
          <InfoCards items={AFFILIATE.steps} numbered columns={3} />
        </div>
      </Section>
      <Section tone="ivory" aria-labelledby="expectations-title">
        <div className={blocks.bands}>
          <div className={blocks.stack}>
            <BlockHead
              id="expectations-title"
              icon="check"
              kicker="Partner standards"
              title="What we expect from partners"
              lead="Within the DMV, trips are served directly or through partners depending on the confirmed itinerary; beyond it, suitable trips go to reviewed operators."
            />
            <Checklist items={AFFILIATE.expectations} columns={2} />
          </div>
          <Faq title="Affiliate Program FAQ" items={AFFILIATE.faq} />
        </div>
      </Section>
    </main>
  );
}
