import { REVIEWS } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils/cn";
import ReviewMeta from "./ReviewMeta";
import styles from "./ReviewQuote.module.css";

/**
 * A real Google review, looked up by author in reviews.json (spec §8).
 * `excerpt` replaces the text when the full review is long or names a
 * chauffeur whose name is not cleared for publication yet (spec §10): use
 * brackets for any editorial change, never reword the client.
 * size "large": Urbanist 400 28px max 48ch. `clamp`: 3 lines on mobile with a
 * native "Read more" (<details>, no JS). Attribution: ReviewMeta (Google
 * "G", author, stars, date and review link when the data has them).
 */
export default function ReviewQuote({
  author,
  excerpt,
  size = "large",
  tone = "light",
  clamp = false,
  showAll = false,
  className,
}: {
  author: string;
  excerpt?: string;
  size?: "large" | "small";
  tone?: "light" | "dark";
  clamp?: boolean;
  /** "See all on Google" after the attribution. */
  showAll?: boolean;
  className?: string;
}) {
  const review = REVIEWS.find((r) => r.author === author);
  if (!review) return null;
  return (
    <figure className={cn(styles.figure, styles[size], tone === "dark" && styles.onDark, clamp && styles.clamp, className)}>
      <blockquote className={styles.quote}>
        <p>“{excerpt ?? review.text}”</p>
      </blockquote>
      {clamp ? (
        <details className={styles.more}>
          <summary>Read more</summary>
        </details>
      ) : null}
      <figcaption className={styles.author}>
        <ReviewMeta review={review} tone={tone} showAll={showAll} />
      </figcaption>
    </figure>
  );
}
