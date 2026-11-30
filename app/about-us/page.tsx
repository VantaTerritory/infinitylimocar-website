import Link from "next/link";
import BlockHead from "@/components/sections/company/BlockHead";
import InfoCards from "@/components/sections/company/InfoCards";
import StoryPanel from "@/components/sections/company/StoryPanel";
import blocks from "@/components/sections/company/blocks.module.css";
import ServiceIndex, { type IndexRow } from "@/components/sections/home/ServiceIndex";
import PageHero from "@/components/sections/shared/PageHero";
import Section from "@/components/ui/Section";
import { ABOUT } from "@/lib/content/company";
import { getServiceContent } from "@/lib/content/services";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import styles from "./page.module.css";

const PATH = "/about-us";
const S = "/images/photos/session/";

export const metadata = pageMetadata(PATH);

/** Home v3 language. Every photo is a real session photo of Infinity's own cars and chauffeurs. */
export default function Page() {
  const page = getPage(PATH);
  const { address, legalName, credentials, memberships } = siteConfig;
  const services: IndexRow[] = ABOUT.services.map((s) => {
    const hero = getServiceContent(s.href).hero;
    return { name: s.title, fact: s.text, href: s.href, photo: { src: hero.src, alt: hero.alt, className: hero.bw ? "bw" : undefined } };
  });
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow="About · Springfield, VA"
        title={page.h1}
        lead={ABOUT.lead}
        image={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0121.webp`}
        imageAlt="Infinity chauffeurs in dark suits beside a row of black Cadillac Escalades"
        caption="Infinity chauffeurs · Cadillac Escalade"
      >
        <dl className={styles.stats}>
          {siteConfig.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <StoryPanel
        id="who-title"
        icon="users"
        kicker="Who we are"
        title={ABOUT.who.title}
        paragraphs={ABOUT.who.paragraphs}
        image={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0279.webp`}
        imageAlt="Three Infinity chauffeurs standing by their Cadillac Escalade ESVs"
        caption="Infinity chauffeurs · Cadillac Escalade ESV"
      >
        <InfoCards
          columns={1}
          icons={["file", "pin", "shield"]}
          items={[
            { title: "Company", text: legalName },
            { title: "Office", text: `${address.street}, ${address.city}, ${address.region} ${address.postalCode}` },
            { title: "Operating authority", text: credentials.list.join(" · ") },
          ]}
          className={styles.facts}
        />
      </StoryPanel>

      <Section tone="onyx" aria-labelledby="notice-title">
        <div className={blocks.split}>
          <BlockHead id="notice-title" icon="star" kicker="Why clients stay" title="What clients notice first" tone="dark" />
          <InfoCards items={ABOUT.pillars} icons={["clock", "mail", "plane"]} columns={1} />
        </div>
      </Section>

      <Section tone="quiet" aria-labelledby="what-title">
        <ServiceIndex id="what-title" kicker="What we do" title="Chauffeured transportation for every kind of trip" lead={ABOUT.reach} rows={services} />
      </Section>

      <Section tone="ivory" aria-labelledby="trust-title">
        <div className={blocks.stack}>
          <div className={blocks.split}>
            <BlockHead id="trust-title" icon="shield" kicker="Standards" title="Standards you can check" />
            <InfoCards items={ABOUT.trust} icons={["users", "award", "star"]} columns={1} />
          </div>
          <p className={blocks.members}>
            Member of {memberships.map((m) => m.short).join(" · ")}.{" "}
            <Link href="/memberships-affiliations" className={blocks.membersLink}>
              All memberships and credentials
            </Link>
          </p>
        </div>
      </Section>
    </main>
  );
}
