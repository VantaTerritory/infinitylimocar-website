import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import { getPage } from "@/lib/seo/pages";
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
    photo: { src: `${S}infinity-limo-luxury-suv-tall-0582-scaled-1.webp`, alt: "Black Cadillac Escalades parked at night, lights reflected on wet pavement" },
  },
  {
    href: "/maryland-chauffeured-transportation",
    note: "Bethesda, National Harbor, Annapolis, Baltimore",
    photo: { src: `${S}infinity-limo-washington-dc-luxury-suv-car-service-0227.webp`, alt: "Black GMC Yukon parked on snow beside concrete walls" },
  },
] as const;

/**
 * "Areas we serve" (home v3, after the Premier Limo reference): photo cards
 * with the place name in an ivory tab notched into the top-left corner and a
 * gold arrow disc. Only the area pages that exist.
 */
export default function AreaCards() {
  return (
    <div className={styles.wrap}>
      <Heading level="h3" as="h3" id="areas-title" className={styles.title}>
        Areas we serve
      </Heading>
      <ul className={styles.grid} aria-labelledby="areas-title" data-reveal-stagger="">
        {AREAS.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className={styles.card}>
              <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(min-width: 900px) 420px, 80vw" className={styles.img} />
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
    </div>
  );
}
