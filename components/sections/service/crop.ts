import type { Photo } from "@/lib/content/services/types";
import styles from "./crop.module.css";

/** Photo.crop → object-position class (no inline styles). */
export const cropClass = (crop: Photo["crop"]) => (crop ? styles[crop] : undefined);
