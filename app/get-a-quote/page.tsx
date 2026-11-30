import { Suspense } from "react";
import QuoteForm from "@/components/booking/QuoteForm";
import QuoteFormFromParams from "@/components/booking/QuoteFormFromParams";
import BlockHead from "@/components/sections/company/BlockHead";
import LineIcon from "@/components/ui/LineIcon";
import Section from "@/components/ui/Section";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import styles from "./page.module.css";

const PATH = "/get-a-quote";

export const metadata = pageMetadata(PATH);

/**
 * Home v3 language: one ivory band. Intro on the left (sticky on desktop),
 * the 4-step form on a paper card like the home booking card. The form
 * resumes step 1 from the query string any widget sends (PREFILL_FIELDS in
 * lib/data/quote.ts) and offers "Common trips".
 */
export default function Page() {
  const page = getPage(PATH);
  const { phone, hours } = siteConfig;
  return (
    <main>
      <Section tone="ivory" innerClassName={styles.layout} className={styles.band}>
        <div className={styles.intro}>
          <BlockHead
            id="page-title"
            level="h1"
            as="h1"
            icon="calendar"
            kicker={siteConfig.serviceArea}
            title={page.h1}
            lead="The office answers 24/7, usually within minutes."
          />
        </div>

        <div className={styles.aside}>
          <ul className={styles.notes}>
            <li>
              <span className={styles.noteIcon} aria-hidden="true">
                <LineIcon name="file" size={18} />
              </span>
              A quote request is not a confirmed reservation. No payment is collected.
            </li>
            <li>
              <span className={styles.noteIcon} aria-hidden="true">
                <LineIcon name="check" size={18} />
              </span>
              Dispatch confirms vehicle availability, luggage fit and flight details with you.
            </li>
          </ul>
          <a href={`tel:${phone.tel}`} className={styles.phone}>
            <span className={styles.phoneIcon} aria-hidden="true">
              <LineIcon name="phone" size={20} />
            </span>
            <span className={styles.phoneText}>
              <span className={styles.phoneLabel}>Prefer to talk? {hours}</span>
              <span className={styles.phoneNumber}>{phone.display}</span>
            </span>
          </a>
        </div>

        <section className={styles.formCard} aria-label="Quote request form">
          {/* The fallback is the same form without prefill; the client render
              with the query string replaces it. */}
          <Suspense fallback={<QuoteForm showTrips />}>
            <QuoteFormFromParams />
          </Suspense>
        </section>
      </Section>
    </main>
  );
}
