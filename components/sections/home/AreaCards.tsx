import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import LineIcon from "@/components/ui/LineIcon";
import { getPage } from "@/lib/seo/pages";
import { cn } from "@/lib/utils/cn";
import styles from "./AreaCards.module.css";

const S = "/images/photos/session/";

/** The three state pages that exist (lib/seo/pages.ts); photo = each page's own hero. */
const AREAS = [
  {
    href: "/areas/limousine-and-car-services-in-washington-dc",
    note: "Downtown, Capitol Hill, Georgetown, the Wharf",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-0611.webp`, alt: "Black SUV in profile with the U.S. Capitol behind" },
  },
  {
    href: "/areas/limousine-and-car-service-in-virginia",
    note: "Arlington, Alexandria, Tysons, Reston",
    // Portrait source: centred, the 4:3 / 16:10 card cut the front Escalade's roof. Frame the cars, not the wet pavement.
    photo: { src: `${S}infinity-limo-luxury-suv-tall-0582-scaled-1.webp`, alt: "Black Cadillac Escalades parked at night, lights reflected on wet pavement", className: styles.cropVirginia },
  },
  {
    href: "/maryland-chauffeured-transportation",
    note: "Bethesda, National Harbor, Annapolis, Baltimore",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-0227.webp`, alt: "Black GMC Yukon parked on snow beside concrete walls" },
  },
] as const;

/**
 * "Main service areas" (home v3, after the Premier Limo reference): photo
 * cards with the place name in an ivory tab notched into the top-left corner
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
              <Image
                src={a.photo.src}
                alt={a.photo.alt}
                fill
                sizes="(min-width: 900px) 420px, 80vw"
                className={cn(styles.img, "className" in a.photo && a.photo.className)}
              />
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
