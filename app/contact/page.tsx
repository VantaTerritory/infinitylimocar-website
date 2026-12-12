import type { ReactNode } from "react";
import BlockHead from "@/components/sections/company/BlockHead";
import ContactForm from "@/components/sections/company/ContactForm";
import PageHero from "@/components/sections/shared/PageHero";
import Button from "@/components/ui/Button";
import LineIcon, { type LineIconName } from "@/components/ui/LineIcon";
import Section from "@/components/ui/Section";
import SocialLinks from "@/components/ui/SocialLinks";
import { CONTACT } from "@/lib/content/company";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import styles from "./page.module.css";

const PATH = "/contact";

export const metadata = pageMetadata(PATH);

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`;

/** Home v3 language: gold phone card + light contact cards | form on a paper
 *  card, then the map in a rounded panel. tel:/mailto: stay real links (GTM). */
export default function Page() {
  const page = getPage(PATH);
  const { phone, tollFree, email, address, hours, legalName } = siteConfig;
  const rows: { icon: LineIconName; label: string; value: ReactNode }[] = [
    { icon: "phone", label: "Toll-free", value: <a href={`tel:${tollFree.tel}`}>{tollFree.display}</a> },
    { icon: "mail", label: "Email", value: <a href={`mailto:${email}`}>{email}</a> },
    {
      icon: "pin",
      label: "Office",
      value: (
        <address className={styles.address}>
          {legalName}
          <br />
          {address.street}, {address.city}, {address.region} {address.postalCode}
        </address>
      ),
    },
  ];
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow={`Contact · ${hours}`}
        title={page.h1}
        lead={CONTACT.lead}
        image="/images/photos/session/infinity-limo-washington-dc-luxury-suv-car-service-exterior-0014.webp"
        imageAlt="Black Lincoln Navigator, front view, parked between brick buildings"
      />

      <Section tone="ivory" aria-labelledby="reach-title">
        <div className={styles.row}>
          <div className={styles.details}>
            <BlockHead id="reach-title" icon="clock" kicker="24/7 office" title={`The office answers ${hours}`} />
            <a href={`tel:${phone.tel}`} className={styles.phone} data-reveal="">
              <span className={styles.phoneIcon} aria-hidden="true">
                <LineIcon name="phone" size={22} />
              </span>
              <span className={styles.phoneText}>
                <span className={styles.phoneLabel}>Call the office</span>
                <span className={styles.phoneNumber}>{phone.display}</span>
              </span>
            </a>
            <ul className={styles.list} data-reveal="">
              {rows.map((r) => (
                <li key={r.label}>
                  <span className={styles.icon} aria-hidden="true">
                    <LineIcon name={r.icon} size={18} />
                  </span>
                  <span className={styles.rowText}>
                    <span className={styles.label}>{r.label}</span>
                    <span className={styles.value}>{r.value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.social}>
              <p className={styles.socialLabel}>
                Reviews and social
              </p>
              <SocialLinks tone="light" label="Reviews and social" />
            </div>
            <div className={styles.quote}>
              <p className={styles.quoteText}>Booking a trip? The quote form asks for everything dispatch needs.</p>
              <Button href="/get-a-quote" arrow>
                {siteConfig.cta.pricing}
              </Button>
            </div>
          </div>

          <div className={styles.formCard} aria-label="Contact form" role="region">
            <ContactForm />
            <ul className={styles.tips}>
              {CONTACT.tips.map((t) => (
                <li key={t}>
                  <span className={styles.tipIcon} aria-hidden="true">
                    <LineIcon name="check" size={12} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="quiet" aria-labelledby="map-title">
        <div className={styles.mapBlock}>
          <div className={styles.mapHead}>
            <BlockHead id="map-title" icon="pin" kicker="Springfield, VA" title="Find our Springfield office" />
            <Button href={MAP_LINK} variant="outline" target="_blank" rel="noopener noreferrer">
              Open in Google Maps<span className="srOnly"> (opens in a new tab)</span>
            </Button>
          </div>
          <div className={styles.mapFrame}>
            <iframe
              src={MAP_SRC}
              title={`Map: ${siteConfig.name}, ${address.street}, ${address.city}, ${address.region}`}
              className={styles.map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
