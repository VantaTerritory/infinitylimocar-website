import ReviewMeta from "@/components/ui/ReviewMeta";
import Section from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";
import type { Review } from "@/lib/data/testimonials";
import BlockHead from "./BlockHead";
import styles from "./ReviewWall.module.css";

/** Every review, server-rendered in CSS columns (masonry without JS), each
 *  on a light card (home v3) with the Google attribution (G, author, stars,
 *  date/link when synced). Chauffeur names are scrubbed in
 *  lib/data/testimonials. */
export default function ReviewWall({ reviews }: { reviews: readonly Review[] }) {
  return (
    <Section tone="quiet" aria-labelledby="wall-title">
      <div className={styles.layout}>
        <BlockHead
          id="wall-title"
          icon="star"
          kicker="Google reviews"
          title="From our Google reviews"
          lead="Five-star Google reviews from travelers, executive assistants, planners and families."
        />
        <p className={styles.all}>
          <a href={siteConfig.reviews.google} target="_blank" rel="noopener noreferrer">
            See all {siteConfig.reviews.googleCount} reviews on Google<span className="srOnly"> (opens in a new tab)</span>
          </a>
        </p>
        <ul className={styles.wall}>
          {reviews.map((r, i) => (
            <li key={`${r.author}-${i}`} className={styles.item}>
              <figure className={styles.card}>
                <blockquote className={styles.quote}>
                  <p>“{r.text}”</p>
                </blockquote>
                <figcaption className={styles.author}>
                  <ReviewMeta review={r} />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
