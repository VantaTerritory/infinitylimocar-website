import { siteConfig } from "@/lib/site-config";
import type { Review } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils/cn";
import GoogleIcon from "./GoogleIcon";
import styles from "./ReviewMeta.module.css";

/**
 * Attribution line of a real Google review: the Google "G", the author, the
 * star rating and, when the data has them (scripts/sync-google-reviews.mjs),
 * the relative date and a link to the review itself. Without a review URL the
 * author links nowhere; "See all on Google" links the Business Profile.
 */
export default function ReviewMeta({
  review,
  tone = "light",
  showAll = false,
  className,
}: {
  review: Review;
  tone?: "light" | "dark";
  /** Adds "See all on Google" (the Business Profile) after the attribution. */
  showAll?: boolean;
  className?: string;
}) {
  const rating = review.rating ?? 5;
  const when = review.publishTime ? relativeTime(review.publishTime) : null;
  return (
    <div className={cn(styles.meta, tone === "dark" && styles.onDark, className)}>
      <GoogleIcon size={18} className={styles.g} />
      <span className={styles.who}>
        <span className={styles.line}>
          {review.url ? (
            <a href={review.url} target="_blank" rel="noopener noreferrer" className={styles.author}>
              {review.author}
              <span className="srOnly"> (read this review on Google, opens in a new tab)</span>
            </a>
          ) : (
            <span className={styles.author}>{review.author}</span>
          )}
          <span className={styles.stars} role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} on={i < rating} />
            ))}
          </span>
        </span>
        <span className={styles.source}>
          Google review{when ? <> · <time dateTime={review.publishTime}>{when}</time></> : null}
          {showAll ? (
            <>
              {" · "}
              <a href={siteConfig.reviews.google} target="_blank" rel="noopener noreferrer" className={styles.all}>
                See all on Google<span className="srOnly"> (opens in a new tab)</span>
              </a>
            </>
          ) : null}
        </span>
      </span>
    </div>
  );
}

function Star({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={13} height={13} aria-hidden="true" focusable="false" className={on ? undefined : styles.off}>
      <path fill="currentColor" d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" />
    </svg>
  );
}

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["week", 7 * 24 * 3600],
  ["day", 24 * 3600],
];

/** "3 weeks ago". Rendered at build time (static pages): resync to refresh. */
function relativeTime(iso: string): string | null {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  const seconds = (t - Date.now()) / 1000;
  const fmt = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return fmt.format(Math.round(seconds / size), unit);
  }
  return fmt.format(0, "day");
}
