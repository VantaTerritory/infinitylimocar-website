import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import { MEMBERSHIPS_WITHOUT_LOGO, TRUST_GROUPS, type TrustItem } from "@/lib/data/memberships";
import { cn } from "@/lib/utils/cn";
import styles from "./Memberships.module.css";

/**
 * Home: operating authority and memberships (client request 4-dec). One
 * paper card per group (lib/data/memberships.ts). Regulators render as type
 * (no official logos for them), associations as their official logos, B/W
 * at rest like the photography and in colour on hover/focus. Every mark links
 * to the organization's own site in a new tab.
 */
export default function Memberships() {
  return (
    <div className={styles.layout}>
      <header className={styles.head} data-reveal="">
        <Kicker icon="award">Credentials</Kicker>
        <Heading level="h2" id="memberships-title" className={styles.title}>
          Licensed to operate, and members of the industry
        </Heading>
      </header>

      <div className={styles.groups} data-reveal-stagger="">
        {TRUST_GROUPS.map((g) => (
          <section key={g.id} className={cn(styles.group, g.kind === "logo" && styles.groupLogos)} aria-labelledby={`trust-${g.id}`}>
            <div className={styles.groupHead}>
              <h3 id={`trust-${g.id}`} className={styles.groupTitle}>
                {g.title}
              </h3>
              <p className={styles.groupLead}>{g.lead}</p>
            </div>
            <ul className={cn(styles.items, g.kind === "logo" ? styles.logos : styles.types)}>
              {g.items.map((item) => (
                <li key={item.short}>{g.kind === "logo" ? <LogoMark item={item} /> : <TypeMark item={item} />}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className={styles.more}>
        {MEMBERSHIPS_WITHOUT_LOGO > 0 ? <>Plus {MEMBERSHIPS_WITHOUT_LOGO} chambers, hospitality and meeting-planner memberships. </> : null}
        <Link href="/memberships-affiliations" className={styles.moreLink}>
          All memberships and credentials
        </Link>
      </p>
    </div>
  );
}

function TypeMark({ item }: { item: TrustItem }) {
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.type}>
      <span className={styles.typeShort}>{item.short}</span>
      <span className={styles.typeValue}>{item.value}</span>
      <span className={styles.typeName}>{item.name}</span>
      <span className={styles.go} aria-hidden="true">
        <ArrowIcon size={11} />
      </span>
      <span className="srOnly"> (opens the agency&rsquo;s site in a new tab)</span>
    </a>
  );
}

function LogoMark({ item }: { item: TrustItem }) {
  if (!item.logo) return null;
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.logo} title={item.name}>
      <Image
        src={item.logo.src}
        alt={`${item.name} (opens in a new tab)`}
        width={item.logo.width}
        height={item.logo.height}
        sizes="160px"
        className={styles.logoImg}
      />
    </a>
  );
}
