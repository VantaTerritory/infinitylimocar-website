import QuoteConfirmation from "@/components/booking/QuoteConfirmation";
import BlockHead from "@/components/sections/company/BlockHead";
import InfoCards from "@/components/sections/company/InfoCards";
import blocks from "@/components/sections/company/blocks.module.css";
import PageHero from "@/components/sections/shared/PageHero";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { THANK_YOU } from "@/lib/content/company";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";

const PATH = "/thank-you";

export const metadata = pageMetadata(PATH);

export default function Page() {
  const page = getPage(PATH);
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow={THANK_YOU.eyebrow}
        title={page.h1}
        lead={
          <>
            {THANK_YOU.lead} For urgent trips call <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>.
          </>
        }
        actions={
          <>
            <Button href={`tel:${siteConfig.phone.tel}`} arrow>
              {siteConfig.cta.call}
            </Button>
            <Button href="/fleet" variant="outline" tone="dark">
              Explore the fleet
            </Button>
          </>
        }
      />
      <Section tone="ivory" aria-labelledby="next-title">
        <div className={blocks.stack}>
          <QuoteConfirmation />
          <BlockHead id="next-title" icon="route" kicker="What happens next" title="From request to reservation" />
          <InfoCards items={THANK_YOU.steps} numbered columns={3} />
        </div>
      </Section>
    </main>
  );
}
