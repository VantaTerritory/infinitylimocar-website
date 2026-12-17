import Link from "next/link";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Kicker from "@/components/ui/Kicker";
import { DESTINATIONS, REGION_HUB, REGION_LABEL, type DestinationRegion } from "@/lib/data/destinations";
import { WORLD_MAP, project } from "@/lib/data/world-dots";
import styles from "./Worldwide.module.css";

/**
 * Home "Worldwide" band (feedback 17-dec: the nav item lands here, so every
 * menu item has its home section). Dotted world map with routes out of DC
 * (recovered from the v1 coverage map) + the destination pages by region,
 * cities and countries only (airports live in the Airports menu).
 * The map is decorative; the lists carry the content.
 */
const HUB = project(-77.04, 38.9);

const ROUTES = [
  { name: "New York", lon: -74, lat: 40.7 },
  { name: "Boston", lon: -71.06, lat: 42.36 },
  { name: "Toronto", lon: -79.4, lat: 43.7 },
  { name: "Chicago", lon: -87.6, lat: 41.9 },
  { name: "Atlanta", lon: -84.4, lat: 33.7 },
  { name: "Miami", lon: -80.2, lat: 25.8 },
  { name: "Dallas", lon: -96.8, lat: 32.8 },
  { name: "Los Angeles", lon: -118.2, lat: 34.05 },
  { name: "Vancouver", lon: -123.1, lat: 49.3 },
  { name: "London", lon: -0.13, lat: 51.5, label: "Europe" },
  { name: "Dubai", lon: 55.3, lat: 25.2, label: "Middle East" },
  { name: "Tokyo", lon: 139.7, lat: 35.7, label: "Asia-Pacific" },
] as const;

const REGIONS: DestinationRegion[] = ["us", "canada", "europe", "middle-east", "asia-pacific"];

/** Quadratic arc from the hub, lifted in proportion to its length. */
function arc(x: number, y: number) {
  const mx = (HUB.x + x) / 2;
  const my = (HUB.y + y) / 2;
  const lift = Math.min(70, Math.hypot(x - HUB.x, y - HUB.y) * 0.32);
  return `M${HUB.x.toFixed(1)} ${HUB.y.toFixed(1)}Q${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
}

function WorldMap() {
  return (
    <svg className={styles.map} viewBox={`0 0 ${WORLD_MAP.width} ${WORLD_MAP.height}`} aria-hidden="true" focusable="false">
      <path className={styles.land} d={WORLD_MAP.dots} />
      {ROUTES.map((r) => {
        const p = project(r.lon, r.lat);
        const d = arc(p.x, p.y);
        const label = "label" in r ? r.label : undefined;
        const right = r.lon > -77 && r.lon < 120;
        return (
          <g key={r.name} className={styles.route}>
            <path className={styles.routeLine} d={d} />
            <path className={styles.routeFlight} d={d} pathLength={100} />
            <circle className={styles.city} cx={p.x} cy={p.y} r="3" />
            {label ? (
              <text className={styles.cityLabel} x={p.x + (right ? 6 : -6)} y={p.y + 4} textAnchor={right ? "start" : "end"}>
                {label}
              </text>
            ) : null}
          </g>
        );
      })}
      <circle className={styles.hubPulse} cx={HUB.x} cy={HUB.y} r="6" />
      <circle className={styles.hub} cx={HUB.x} cy={HUB.y} r="5" />
      <text className={styles.hubLabel} x={HUB.x + 4} y={HUB.y + 22} textAnchor="middle">
        Washington DC
      </text>
    </svg>
  );
}

export default function Worldwide() {
  return (
    <div className={styles.layout}>
      <header className={styles.head} data-reveal="">
        <Kicker icon="route">Nationwide &amp; worldwide</Kicker>
        <Heading level="h2" id="worldwide-title" className={styles.title}>
          One office, wherever you land
        </Heading>
        <p className={styles.lead}>
          Book trips in other cities with the same 24/7 team. Vetted local affiliates drive, and we stay your single
          point of contact.
        </p>
        <Button href="/nationwide-worldwide-chauffeured-transportation" variant="primary" size="lg" arrow className={styles.cta}>
          Nationwide &amp; worldwide
        </Button>
      </header>

      <div className={styles.body}>
        <WorldMap />
        <div className={styles.regions} data-reveal-stagger="">
          {REGIONS.map((region) => {
            const places = DESTINATIONS.filter((d) => d.region === region && d.kind !== "airport" && d.kind !== "hub");
            return (
              <section key={region} className={styles.region} aria-labelledby={`worldwide-${region}`}>
                <h3 id={`worldwide-${region}`} className={styles.regionTitle}>
                  <Link href={REGION_HUB[region]}>{REGION_LABEL[region]}</Link>
                </h3>
                <ul className={styles.places}>
                  {places.map((d) => (
                    <li key={d.slug}>
                      <Link href={`/${d.slug}`}>{d.label}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
