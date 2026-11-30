import FleetPhoto from "@/components/sections/fleet/FleetPhoto";
import Button from "@/components/ui/Button";
import LineIcon from "@/components/ui/LineIcon";
import { FLEET } from "@/lib/data/fleet";
import { cn } from "@/lib/utils/cn";
import Head from "./Head";
import styles from "./VehicleRow.module.css";

/**
 * Vehicles that fit (home v3 fleet cards): paper card, real photo with the
 * name in a tab notched into its bottom edge, an "Infinity fleet / Through a
 * partner" tag, passengers and bags with line icons, and a link to the
 * vehicle on /fleet. Three vehicles, two on the quiet archetype; order
 * follows the content. Mobile: a native scroll-snap rail.
 */
export default function VehicleRow({
  title,
  lead,
  slugs,
  max = 3,
  tone = "light",
}: {
  title: string;
  lead?: string;
  slugs: readonly string[];
  max?: 2 | 3;
  /** Kept for callers; the cards are paper on every band. */
  tone?: "light" | "dark";
}) {
  const vehicles = slugs
    .map((s) => FLEET.find((v) => v.slug === s))
    .filter((v) => v !== undefined)
    .slice(0, max);
  if (!vehicles.length) return null;
  return (
    <div className={styles.layout}>
      <Head
        id="vehicles-title"
        kicker="Vehicles"
        icon="car"
        title={title}
        lead={lead}
        action={
          <Button href="/fleet" variant="outline" tone={tone} size="md">
            The full fleet
          </Button>
        }
      />
      <ul className={cn(styles.row, max === 2 && styles.two)} data-reveal-stagger="">
        {vehicles.map((v) => (
          <li key={v.slug} className={styles.item}>
            <article className={styles.card} aria-labelledby={`vehicle-${v.slug}`}>
              <div className={styles.media}>
                <FleetPhoto vehicle={v} sizes="(min-width: 900px) 420px, 80vw" badge={false} arrive />
                <span className={styles.tag}>{v.partner ? "Through a partner" : "Infinity fleet"}</span>
                <h3 id={`vehicle-${v.slug}`} className={styles.nameTab}>
                  {v.name}
                </h3>
              </div>
              <ul className={styles.specs}>
                <li>
                  <LineIcon name="users" size={18} className={styles.specIcon} />
                  <span>
                    <b className="tabular">{v.passengers}</b> passengers
                  </span>
                </li>
                <li>
                  <LineIcon name="bag" size={18} className={styles.specIcon} />
                  <span>
                    <b className="tabular">{v.bags}</b> {v.bags === "1" ? "bag" : "bags"}
                  </span>
                </li>
              </ul>
              <Button href={`/fleet#${v.slug}`} variant="primary" size="md" block className={styles.cta}>
                View vehicle<span className="srOnly">: {v.name}</span>
              </Button>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
