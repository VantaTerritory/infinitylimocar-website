import type { ReactNode } from "react";
import { AreaMapPanel } from "@/components/sections/home/AreaMap";
import ServiceIndex, { type IndexRow } from "@/components/sections/home/ServiceIndex";
import Faq from "@/components/sections/shared/Faq";
import Kicker from "@/components/ui/Kicker";
import ReviewQuote from "@/components/ui/ReviewQuote";
import Section from "@/components/ui/Section";
import { getServiceContent, hasServiceContent } from "@/lib/content/services";
import type { ServiceContent } from "@/lib/content/services/types";
import { AREA_MAP_PLACES } from "@/lib/data/area-maps";
import { STANDARD_INTRO } from "@/lib/data/standard";
import { relatedReviews } from "@/lib/data/testimonials";
import { getPage } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import AlsoUseful from "./AlsoUseful";
import DayTimeline from "./DayTimeline";
import Gallery from "./Gallery";
import MeetBlock from "./MeetBlock";
import PlaceMap from "./PlaceMap";
import ProcessLine from "./ProcessLine";
import Rows from "./Rows";
import ServiceHero from "./ServiceHero";
import Story from "./Story";
import VehicleRow from "./VehicleRow";
import styles from "./ServicePage.module.css";

/**
 * Every service, corporate, group, airport, area and nationwide route, in the
 * home v3 language: dark photo hero with the quote card, then the ivory sheet
 * rising over it (large top radius) and square bands below, content in paper
 * cards. The blocks and their order still come from the page's archetype, so
 * an airport page, a corporate page, a wedding page and the Arlington page do
 * not share one skeleton.
 */
export default function ServicePage({ path }: { path: string }) {
  const page = getPage(path);
  const c = getServiceContent(path);
  const hero = {
    title: page.h1,
    lead: c.lead,
    eyebrow: c.eyebrow ?? "Washington DC · Virginia · Maryland",
    photo: c.hero,
    preset: c.quotePreset,
  };

  return <main>{RENDER[c.archetype](c, hero, page.label)}</main>;
}

type HeroProps = Pick<Parameters<typeof ServiceHero>[0], "title" | "lead" | "eyebrow" | "photo" | "preset">;

/** The ivory band that rises over the hero. `hang`: the hero's quote card
 *  overlaps its top (every onyx hero), so it starts lower on desktop. */
function Sheet({ hang = true, children }: { hang?: boolean; children: ReactNode }) {
  return (
    <section data-tone="ivory" className={cn(styles.sheet, hang && styles.sheetHang)}>
      <div className={cn("container", styles.stack)}>{children}</div>
    </section>
  );
}

const RENDER: Record<ServiceContent["archetype"], (c: ServiceContent, hero: HeroProps, label: string) => ReactNode> = {
  /* A · Arrival: where the chauffeur waits first. */
  arrival: (c, hero, label) =>
    c.meetBoard ? (
      <>
        <ServiceHero variant="split" tone="onyx" {...hero} />
        <Sheet>
          {c.intro ? <Story id="intro-title" kicker={label} icon="plane" title={c.intro.title} body={c.intro.body} aside={review(c)} /> : null}
          {c.placeMap ? <PlaceMap mapKey={c.placeMap} preset={c.quotePreset} /> : null}
        </Sheet>
        <Section tone="oxblood" aria-labelledby="meet-title">
          <MeetBlock board />
        </Section>
        <Section tone="ivory">
          <div className={styles.stack}>
            {c.trips ? <Rows id="trips-title" kicker="Typical trips" title={c.trips.title} lead={c.trips.lead} items={c.trips.items} /> : null}
            {c.vehicles ? <VehicleRow {...c.vehicles} /> : null}
            <Faq title={c.faqTitle} items={c.faq} />
            <AlsoUseful paths={c.related} />
          </div>
        </Section>
      </>
    ) : (
      <>
        <ServiceHero variant="split" tone="onyx" {...hero} />
        <Sheet>
          <MeetBlock meetPoint={c.meetPoint} />
          {c.terminals ? (
            <Rows id="terminals-title" kicker="On arrival" icon="plane" title={c.terminals.title} lead={c.terminals.lead} items={c.terminals.items} />
          ) : null}
          {c.intro ? <Story id="intro-title" kicker={label} icon="plane" title={c.intro.title} body={c.intro.body} aside={review(c)} /> : null}
          {c.placeMap ? <PlaceMap mapKey={c.placeMap} preset={c.quotePreset} /> : null}
          {c.trips ? <Rows id="trips-title" kicker="Typical trips" title={c.trips.title} lead={c.trips.lead} items={c.trips.items} /> : null}
        </Sheet>
        {c.vehicles ? (
          <Section tone="onyx" aria-labelledby="vehicles-title">
            <VehicleRow {...c.vehicles} tone="dark" />
          </Section>
        ) : null}
        <Section tone="ivory">
          <div className={styles.stack}>
            <Faq title={c.faqTitle} items={c.faq} />
            <AlsoUseful paths={c.related} />
          </div>
        </Section>
      </>
    ),

  /* B · Business: the story and the program first, the process on onyx. */
  business: (c, hero, label) => (
    <>
      <ServiceHero variant="split" tone="onyx" {...hero} />
      <Sheet>
        {c.intro ? (
          <Story
            id="intro-title"
            kicker={label}
            icon="users"
            title={c.intro.title}
            body={c.intro.body}
            aside={c.statement ? <Statement /> : review(c)}
          />
        ) : null}
        {c.children ? <Children c={c} /> : null}
      </Sheet>
      {c.process ? (
        <Section tone="onyx" aria-labelledby="process-title">
          <ProcessLine {...c.process} />
        </Section>
      ) : null}
      <Section tone="ivory">
        <div className={styles.stack}>
          {c.audiences ? (
            <Rows id="audiences-title" kicker="Who books" icon="users" title={c.audiences.title} items={c.audiences.columns} layout="columns" />
          ) : null}
          {c.trips ? <Rows id="trips-title" kicker="Typical trips" title={c.trips.title} lead={c.trips.lead} items={c.trips.items} /> : null}
          {c.statement && c.review ? <ReviewBlock c={c} topic={`${hero.title} ${label}`} /> : null}
          {c.vehicles ? <VehicleRow {...c.vehicles} /> : null}
          <Faq title={c.faqTitle} items={c.faq} />
          <AlsoUseful paths={c.related} />
        </div>
      </Section>
    </>
  ),

  /* C · Occasion: photo-led, the day in order on the oxblood band. */
  occasion: (c, hero, label) => (
    <>
      <ServiceHero variant="full" tone="onyx" {...hero} />
      <Sheet>
        {c.intro ? <Story id="intro-title" kicker={label} icon="calendar" title={c.intro.title} body={c.intro.body} /> : null}
        {/* Three photos in one row (feedback 12 dic: the large + stacked gallery took too much height). */}
        {c.gallery ? <Gallery photos={c.gallery} label={`Photos: ${hero.title}`} /> : null}
      </Sheet>
      {c.day ? (
        <Section tone="oxblood" aria-labelledby="day-title">
          <DayTimeline {...c.day} />
        </Section>
      ) : null}
      <Section tone="ivory">
        <div className={styles.stack}>
          {c.review ? <ReviewBlock c={c} topic={`${hero.title} ${label}`} /> : null}
          {c.trips ? <Rows id="trips-title" kicker="Typical trips" title={c.trips.title} lead={c.trips.lead} items={c.trips.items} /> : null}
          {c.vehicles ? <VehicleRow {...c.vehicles} /> : null}
          <Faq title={c.faqTitle} items={c.faq} />
          <AlsoUseful paths={c.related} />
        </div>
      </Section>
    </>
  ),

  /* D · Quiet: one stone band, phone first, no gold but the button. */
  quiet: (c, hero) => (
    <>
      {/* Same hero as the other service pages (feedback 12 dic: the light framed hero read as broken). */}
      <ServiceHero variant="split" tone="onyx" {...hero} />
      <Section tone="quiet" className={styles.quietBand}>
        <div className={styles.stack}>
          {c.intro ? <Story id="intro-title" title={c.intro.title} body={c.intro.body} /> : null}
          {c.day ? <DayTimeline {...c.day} quiet kicker="The day" /> : null}
          {c.vehicles ? <VehicleRow {...c.vehicles} max={2} /> : null}
          <Faq title={c.faqTitle} items={c.faq} />
          <AlsoUseful paths={c.related} />
        </div>
      </Section>
    </>
  ),

  /* Index (hubs and areas): the children as photo cards, coverage, process. */
  index: (c, hero) => (
    <>
      {/* Every landing keeps the same hero: photo as background, form on the right (feedback 12 dic). */}
      <ServiceHero variant="split" tone="onyx" {...hero} />
      <Sheet>
        {c.intro ? <Story id="intro-title" kicker="Overview" icon="pin" title={c.intro.title} body={c.intro.body} /> : null}
        {c.children ? <Children c={c} /> : null}
        {c.trips ? (
          <Rows
            id="trips-title"
            kicker="Coverage"
            icon="pin"
            title={c.trips.title}
            lead={c.trips.lead}
            items={c.trips.items}
            layout="columns"
            aside={c.areaMap ? <AreaMapPanel area={c.areaMap} label={areaMapLabel(c.areaMap)} /> : undefined}
          />
        ) : null}
        {c.regions?.map((r) => (
          <Rows key={r.id} id={r.id} kicker="Destinations" icon="route" title={r.title} lead={r.lead} items={r.items} layout="columns" />
        ))}
      </Sheet>
      {c.process ? (
        <Section tone="onyx" aria-labelledby="process-title">
          <ProcessLine {...c.process} />
        </Section>
      ) : null}
      <Section tone="ivory">
        <div className={styles.stack}>
          {c.vehicles ? <VehicleRow {...c.vehicles} /> : null}
          <Faq title={c.faqTitle} items={c.faq} />
          <AlsoUseful paths={c.related} />
        </div>
      </Section>
    </>
  ),
};

const AREA_NAMES = { dc: "Washington DC", va: "Northern Virginia", md: "Maryland" } as const;

function areaMapLabel(area: keyof typeof AREA_NAMES) {
  const places = AREA_MAP_PLACES[area].map((p) => p.name);
  return `Map of ${AREA_NAMES[area]} marking ${places.slice(0, -1).join(", ")} and ${places.at(-1)}`;
}

function review(c: ServiceContent) {
  return c.review ? <ReviewQuote author={c.review.author} excerpt={c.review.excerpt} clamp /> : undefined;
}

/**
 * Client reviews on their own: the page's review large on the left, two short
 * related ones stacked on the right (one card alone left a wide empty band).
 */
function ReviewBlock({ c, topic }: { c: ServiceContent; topic: string }) {
  if (!c.review) return null;
  const more = relatedReviews(topic, [c.review.author]);
  return (
    <div className={styles.reviews} data-reveal-stagger="">
      <div className={cn(styles.review, more.length > 0 && styles.reviewMain)}>
        <Kicker icon="star">Google review</Kicker>
        <ReviewQuote author={c.review.author} excerpt={c.review.excerpt} clamp />
        {more.length ? (
          <a className={styles.reviewsAll} href={siteConfig.reviews.google} target="_blank" rel="noopener noreferrer">
            {siteConfig.reviews.googleRating} on Google · {siteConfig.reviews.googleCount} reviews
          </a>
        ) : null}
      </div>
      {more.length ? (
        <div className={styles.reviewsSide}>
          {more.map((r) => (
            <div key={r.author} className={cn(styles.review, styles.reviewSmall)}>
              <ReviewQuote author={r.author} size="small" />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** The company's own response story (Intake), set as a statement, not a review. */
function Statement() {
  return (
    <figure className={styles.statement}>
      <Kicker icon="shield">From the office</Kicker>
      <blockquote className={styles.statementText}>
        <p>{STANDARD_INTRO}</p>
      </blockquote>
      <figcaption className={styles.statementBy}>Infinity Limo Car · the office, Springfield VA</figcaption>
    </figure>
  );
}

/** Hub children as the home's service cards; each card's photo is the child's hero. */
function Children({ c }: { c: ServiceContent }) {
  if (!c.children) return null;
  const areas = c.children.links.some((l) => l.href.startsWith("/areas/") || l.href === "/maryland-chauffeured-transportation");
  const kicker = areas ? "Areas" : "Services";
  const rows: IndexRow[] = c.children.links.map((l) => {
    const child = hasServiceContent(l.href) ? getServiceContent(l.href).hero : c.hero;
    return {
      name: getPage(l.href).label,
      fact: l.text,
      href: l.href,
      photo: { src: child.src, alt: child.alt, className: child.bw ? "bw" : undefined },
      featured: l.featured,
    };
  });
  return <ServiceIndex id="children-title" kicker={kicker} title={c.children.title} lead={c.children.lead} rows={rows} />;
}
