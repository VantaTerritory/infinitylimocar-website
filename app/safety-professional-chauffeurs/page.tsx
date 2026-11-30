import BlockHead from "@/components/sections/company/BlockHead";
import Checklist from "@/components/sections/company/Checklist";
import InfoCards from "@/components/sections/company/InfoCards";
import StoryPanel from "@/components/sections/company/StoryPanel";
import blocks from "@/components/sections/company/blocks.module.css";
import PageHero from "@/components/sections/shared/PageHero";
import Button from "@/components/ui/Button";
import LineIcon from "@/components/ui/LineIcon";
import Section from "@/components/ui/Section";
import { SAFETY } from "@/lib/content/company";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import styles from "./page.module.css";

const PATH = "/safety-professional-chauffeurs";
const S = "/images/photos/session/";

export const metadata = pageMetadata(PATH);

/** Home v3 language: chauffeurs (real session photos), operations on onyx, planning on ivory. */
export default function Page() {
  const page = getPage(PATH);
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow="Safety · Chauffeurs · Operations"
        title={page.h1}
        lead={SAFETY.lead}
        image={`${S}corporate-chauffeurs-escalades.webp`}
        imageAlt="Infinity chauffeurs in dark suits standing by their black Cadillac Escalades"
        imageClassName="bw"
      />
      <StoryPanel
        id="chauffeurs-title"
        icon="users"
        kicker="Chauffeurs"
        title="Licensed, trained and with us for years"
        paragraphs={[SAFETY.chauffeurIntro]}
        image={`${S}infinity-limo-washington-dc-professional-chauffeur-service-0724.webp`}
        imageAlt="Two Infinity chauffeurs in dark suits beside black Cadillac Escalades"
        caption="Infinity chauffeurs · Cadillac Escalade"
        reverse
      >
        <Checklist items={SAFETY.chauffeurChecks} />
      </StoryPanel>

      <Section tone="onyx" aria-labelledby="operations-title">
        <div className={blocks.split}>
          <BlockHead id="operations-title" icon="shield" kicker="Operations" title="Behind every trip" tone="dark" />
          <InfoCards items={SAFETY.operations} icons={["car", "file", "users", "route"]} />
        </div>
      </Section>

      <Section tone="ivory" aria-labelledby="changes-title">
        <div className={blocks.stack}>
          <div className={styles.split}>
            <div className={styles.col}>
              <BlockHead id="changes-title" icon="clock" kicker="Dispatch" title={SAFETY.changes.title} />
              {SAFETY.changes.paragraphs.map((p) => (
                <p key={p} className={styles.p}>
                  {p}
                </p>
              ))}
            </div>
            <div className={styles.col}>
              <BlockHead id="planning-title" level="h3" title={SAFETY.groupChecklist.title} lead={SAFETY.groupChecklist.intro} />
              <Checklist items={SAFETY.groupChecklist.items} />
            </div>
          </div>
          <div className={styles.credentials} data-reveal="">
            <span className={styles.credIcon} aria-hidden="true">
              <LineIcon name="shield" size={22} />
            </span>
            <p className={styles.credText}>
              <span className={styles.credLabel}>Fully licensed and insured</span>
              {siteConfig.credentials.list.join(" · ")}
            </p>
            <div className={styles.credActions}>
              <Button href="/contact" variant="primary" arrow>
                Request a COI
              </Button>
              <Button href="/memberships-affiliations" variant="outline">
                Credentials &amp; memberships
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
