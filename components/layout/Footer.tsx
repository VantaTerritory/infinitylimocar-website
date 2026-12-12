import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import LineIcon from "@/components/ui/LineIcon";
import Logo from "@/components/ui/Logo";
import SocialLinks from "@/components/ui/SocialLinks";
import { FOOTER_NAV, LEGAL_NAV } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import FooterCta from "./FooterCta";
import styles from "./Footer.module.css";

/**
 * Footer band (home v3): onyx, full width. Brand + address, sitemap columns,
 * and a contact column (phone / email rows, review and social icons, and a
 * small gold quote card hidden on the quote flow itself). Then credentials and memberships in text
 * (official logo files pending) and the legal line.
 */
export default function Footer() {
  const { address, phone, email, credentials, memberships } = siteConfig;
  return (
    <footer className={styles.footer} data-tone="onyx">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo variant="legacy" onDark className={styles.logo} />
            <address className={styles.address}>
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </address>
          </div>

          {FOOTER_NAV.map((col) => (
            <nav key={col.title.label} aria-label={col.title.label} className={styles.col}>
              <p className={styles.colTitle}>{col.title.label}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.contact}>
            <p className={styles.colTitle}>Contact</p>
            <ul className={styles.contactList}>
              <li>
                <a href={`tel:${phone.tel}`} className={styles.contactRow}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <LineIcon name="phone" size={16} />
                  </span>
                  <span className="tabular">{phone.display}</span>
                  <ArrowIcon size={12} className={styles.contactGo} />
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className={styles.contactRow}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <LineIcon name="mail" size={16} />
                  </span>
                  <span className={styles.contactText}>{email}</span>
                  <ArrowIcon size={12} className={styles.contactGo} />
                </a>
              </li>
            </ul>
            <SocialLinks className={styles.social} />
            <FooterCta>
              <Link href="/get-a-quote" className={styles.cta}>
                <span className={styles.ctaTitle}>Book your chauffeur</span>
                <span className={styles.ctaFoot}>
                  <span className={styles.ctaText}>Tell us the flight, the address or the date.</span>
                  <span className={styles.ctaDisc} aria-hidden="true">
                    <ArrowIcon size={14} />
                  </span>
                </span>
              </Link>
            </FooterCta>
          </div>
        </div>

        <div className={styles.trust}>
          <p>
            <span className={styles.trustLabel}>Operating authority</span> {credentials.list.join(" · ")}
          </p>
          <p>
            <span className={styles.trustLabel}>Member of</span> {memberships.map((m) => m.short).join(" · ")}
          </p>
        </div>

        <div className={styles.legal}>
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <ul>
            {LEGAL_NAV.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
