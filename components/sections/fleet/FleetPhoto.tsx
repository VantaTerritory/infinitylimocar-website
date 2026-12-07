import Image from "next/image";
import type { Vehicle } from "@/lib/data/fleet";
import { cn } from "@/lib/utils/cn";
import { FLEET_PHOTOS, hasPhoto } from "./fleetPhotos";
import styles from "./FleetPhoto.module.css";

/**
 * One vehicle on the curb: real photo at the uniform 3:2 crop with the curb
 * line at 82% (spec §5.1), or, when there is no real photo yet (Maybach), a
 * typographic card on the same frame and line. Never an empty box.
 * The "Through a partner" badge is off by default (client feedback 4-dec:
 * no own-fleet / partner labels on the cards).
 */
export default function FleetPhoto({
  vehicle,
  sizes,
  tone = "dark",
  showCaption = false,
  arrive = false,
  badge = false,
  typeName = true,
  className,
}: {
  vehicle: Vehicle;
  sizes: string;
  tone?: "dark" | "light";
  showCaption?: boolean;
  /** The photo arrives in profile when it scrolls in (motion.ts `data-arrive`); the curb line stays put. */
  arrive?: boolean;
  /** "Through a partner" badge on partner vehicles; off when the caller shows its own tag. */
  badge?: boolean;
  /** No-photo card: off when the caller already names the vehicle (notched tab). */
  typeName?: boolean;
  className?: string;
}) {
  const meta = FLEET_PHOTOS[vehicle.slug];
  const photo = hasPhoto(vehicle.image) && meta;

  return (
    <figure className={cn(styles.figure, className)}>
      <div className={cn(styles.frame, !photo && styles.typeCard, tone === "light" && styles.onLight)}>
        {photo ? (
          <div className={styles.car} data-arrive={arrive ? "" : undefined}>
            <Image
              src={vehicle.image}
              alt={meta.alt}
              fill
              sizes={sizes}
              className={cn(styles.img, meta.className, meta.bw && "bw")}
            />
          </div>
        ) : (
          <div className={styles.type}>
            {typeName ? (
              <span className={styles.typeName} aria-hidden="true">
                {vehicle.name}
              </span>
            ) : null}
            <span className={styles.typeModels}>{vehicle.models}</span>
          </div>
        )}
        {vehicle.partner && badge ? <span className={styles.badge}>Through a partner</span> : null}
      </div>
      {showCaption && photo && meta.caption ? (
        <figcaption className={cn(styles.caption, tone === "dark" && styles.captionDark)}>{meta.caption}</figcaption>
      ) : null}
    </figure>
  );
}
