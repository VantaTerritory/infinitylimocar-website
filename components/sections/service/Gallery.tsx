import Image from "next/image";
import type { Photo } from "@/lib/content/services/types";
import { cn } from "@/lib/utils/cn";
import { cropClass } from "./crop";
import styles from "./Gallery.module.css";

/**
 * Occasion archetype: three real photos, one 4:5 large and two 3:2, rounded.
 * A verified "Place · Vehicle" caption sits in a page-colored tab notched
 * into the photo's top-left corner (home AreaCards); that corner is square,
 * so no dark arc of the photo shows around the tab.
 */
export default function Gallery({ photos, label }: { photos: readonly [Photo, Photo, Photo]; label: string }) {
  return (
    <ul className={styles.grid} aria-label={label} data-reveal-stagger="">
      {photos.map((p, i) => (
        <li key={p.src} className={cn(styles.item, i === 0 ? styles.large : styles.small)}>
          <figure className={cn(styles.frame, p.caption && styles.tabbed)}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes={i === 0 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 40vw, 100vw"}
              className={cn(styles.img, cropClass(p.crop), p.bw && "bw")}
              data-parallax=""
            />
            {p.caption ? <figcaption className={styles.tab}>{p.caption}</figcaption> : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}
