import Image from "next/image";
import type { Photo } from "@/lib/content/services/types";
import { cn } from "@/lib/utils/cn";
import { cropClass } from "./crop";
import styles from "./Gallery.module.css";

/**
 * Occasion archetype: three real photos in one row (stacked on mobile),
 * rounded, same 4:3 frame. No "Place · Vehicle" tabs (removed 12 Dec 2026).
 */
export default function Gallery({ photos, label }: { photos: readonly [Photo, Photo, Photo]; label: string }) {
  return (
    <ul className={styles.grid} aria-label={label} data-reveal-stagger="">
      {photos.map((p) => (
        <li key={p.src} className={styles.item}>
          <figure className={styles.frame}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 700px) 33vw, 100vw"
              className={cn(styles.img, cropClass(p.crop), p.bw && "bw")}
              data-parallax=""
            />
          </figure>
        </li>
      ))}
    </ul>
  );
}
