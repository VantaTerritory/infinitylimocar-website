import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import LineIcon from "@/components/ui/LineIcon";
import { getPage } from "@/lib/seo/pages";
import { AREA_MAP_PLACES } from "@/lib/data/area-maps";
import styles from "./AreaCards.module.css";

/** The three state pages that exist (lib/seo/pages.ts); map = public/images/maps/area-<key>.svg. */
const AREAS = [
  { key: "dc", href: "/areas/limousine-and-car-services-in-washington-dc", note: "Downtown, Capitol Hill, Georgetown, the Wharf" },
  { key: "va", href: "/areas/limousine-and-car-service-in-virginia", note: "Arlington, Alexandria, Tysons, Reston" },
  { key: "md", href: "/maryland-chauffeured-transportation", note: "Bethesda, National Harbor, Annapolis, Baltimore" },
] as const;

/**
 * "Main service areas" (home v3, after the Premier Limo reference): map
 * cards (dark map of each area, its main places marked; labels in HTML so they
 * use the site font, placed in % of the 4:3 card) with the place name in an ivory tab notched into the top-left corner
 * and a gold arrow disc. DC, Virginia and Maryland are the main areas, not the
 * only ones (Intake 3.2: long-distance trips and nationwide/worldwide service
 * through affiliates, no geographic restriction), hence the line below.
 */
export default function AreaCards() {
  return (
    <div className={styles.wrap}>
      <Heading level="h3" as="h3" id="areas-title" className={styles.title}>
        Main service areas
      </Heading>
      <ul className={styles.grid} aria-labelledby="areas-title" data-reveal-stagger="">
        {AREAS.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className={styles.card}>
              <span className={styles.map} aria-hidden="true">
                <Image src={`/images/maps/area-${a.key}.svg`} alt="" fill unoptimized className={styles.img} />
                {AREA_MAP_PLACES[a.key].map((p) => (
                  <span
                    key={p.name}
                    className={styles.place}
                    data-side={p.side}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <span className={styles.placeLabel}>{p.name}</span>
                  </span>
                ))}
              </span>
              <span className={styles.tab}>{getPage(a.href).label}</span>
              <span className={styles.foot}>
                <span className={styles.note}>{a.note}</span>
                <span className={styles.go} aria-hidden="true">
                  <ArrowIcon size={14} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className={styles.beyond}>
        <LineIcon name="route" size={18} className={styles.beyondIcon} />
        <span>
          Not limited to the region: long-distance trips, and nationwide and worldwide service through vetted
          affiliates.{" "}
          <Link href="/nationwide-worldwide-chauffeured-transportation" className={styles.beyondLink}>
            Nationwide &amp; worldwide
          </Link>
        </span>
      </p>
    </div>
  );
}
