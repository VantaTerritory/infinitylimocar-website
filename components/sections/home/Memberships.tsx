import Image from "next/image";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import { TRUST_GROUPS } from "@/lib/data/memberships";
import styles from "./Memberships.module.css";

const AUTHORITY = TRUST_GROUPS.find((g) => g.id === "authority")!;
const LOGOS = TRUST_GROUPS.find((g) => g.id === "members")!.items.filter((m) => m.logo);
/** Copies of the logo row in the loop: enough to cover a wide screen twice. */
const COPIES = 4;

/**
 * Credentials and memberships, inside the home booking sheet under the quote
 * card (feedback 7 dic). No card, no button: the title with the operating
 * authority beside it (type only: regulators have no official logo), then
 * "Member of" as an endless, auto-starting logo loop across the full width.
 * Only the first copy of the row is real; the rest are aria-hidden + inert.
 * The loop pauses on hover/focus and stands still under reduced motion.
 */
export default function Memberships() {
  return (
    <section className={styles.wrap} aria-labelledby="memberships-title" data-reveal="">
      <div className={styles.top}>
        <div className={styles.head}>
          <Kicker icon="award">Credentials</Kicker>
          <Heading level="h3" as="h2" id="memberships-title" className={styles.title}>
            Licensed to operate, members of the industry
          </Heading>
        </div>
        <ul className={styles.authorities} aria-label={AUTHORITY.title}>
          {AUTHORITY.items.map((a) => (
            <li key={a.short}>
              {/* Feedback 18-dec: no outbound links on home (licenses included);
                  the verifiable links live on /memberships-affiliations. */}
              <span className={styles.authority} title={a.name}>
                <span className={styles.agency}>{a.short}</span>
                <span className={styles.value}>{a.value}</span>
                <span className="srOnly">, {a.name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.members}>
        <p className={styles.membersLabel} id="members-label">
          Member of
        </p>
        <div className={styles.loop}>
          {Array.from({ length: COPIES }, (_, copy) => (
            <ul
              key={copy}
              className={styles.track}
              aria-labelledby={copy === 0 ? "members-label" : undefined}
              aria-hidden={copy > 0 || undefined}
              inert={copy > 0}
            >
              {LOGOS.map((m) => (
                <li key={m.short}>
                  {/* No external link on the home (feedback 17-dec: keep visitors on the
                      site); the verifiable listings live on /memberships-affiliations. */}
                  <span className={styles.logo} title={m.name}>
                    <Image
                      src={m.logo!.src}
                      alt={m.name}
                      width={m.logo!.width}
                      height={m.logo!.height}
                      sizes="(min-width: 1100px) 240px, 200px"
                      className={styles.logoImg}
                    />
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
