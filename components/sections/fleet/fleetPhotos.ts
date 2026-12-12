import styles from "./FleetPhoto.module.css";

/**
 * Interim fleet photography (spec v2 §5.1): one real session photo per
 * category, cropped to a uniform 3:2 with the floor near 82% of the frame,
 * where FleetPhoto draws the curb line. Never mirrored. Colour files show B/W
 * through `.bw` until they are converted in file.
 * `maxWidth`: native width of the source; callers keep the rendered size at
 * or under 1.5x of it.
 */
export interface FleetPhotoMeta {
  className: string;
  /** Only where the source cannot put the floor at 82% (see FleetPhoto.module.css). */
  curbClassName?: string;
  bw?: boolean;
  alt: string;
  caption?: string;
  width: number;
}

export const FLEET_PHOTOS: Record<string, FleetPhotoMeta> = {
  sedan: {
    className: styles.cropSedan,
    alt: "Black executive sedan from the Infinity fleet parked by a columned entrance",
    width: 1024,
  },
  "mercedes-benz-s-class": {
    className: styles.cropSClass,
    alt: "Black Mercedes-Benz S-Class from the Infinity fleet, front three-quarter view",
    width: 1024,
  },
  "executive-suv": {
    className: styles.cropYukon,
    alt: "Black GMC Yukon from the Infinity fleet, front three-quarter view, parked on snow",
    width: 1920,
  },
  "luxury-suv": {
    className: styles.cropNavigator,
    alt: "Black Lincoln Navigator from the Infinity fleet, front view, at a hotel entrance",
    width: 1920,
  },
  "cadillac-escalade-iql": {
    className: styles.cropIql,
    alt: "Black all-electric Cadillac Escalade IQ at the curb, front view",
    width: 1600,
  },
  "mercedes-sprinter": {
    className: styles.cropSprinter,
    alt: "Black Mercedes-Benz Sprinter passenger van, front three-quarter view",
    width: 1920,
  },
  "stretch-limo": {
    className: styles.cropStretch,
    curbClassName: styles.curbStretch,
    bw: true,
    alt: "Black Lincoln stretch limousine in profile",
    width: 1000,
  },
  "mini-bus": {
    className: styles.cropMinibus,
    bw: true,
    alt: "Black minibus with tinted windows, front three-quarter view",
    width: 640,
  },
  coach: {
    className: styles.cropCoach,
    bw: true,
    alt: "Full-size motorcoach on a road beside a lawn",
    width: 1200,
  },
};

/** A vehicle has a real photo unless its image is the pending marker. */
export const hasPhoto = (image: string) => !image.endsWith("photo-pending.png");
