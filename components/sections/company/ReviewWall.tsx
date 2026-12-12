import Section from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";
import type { Review } from "@/lib/data/testimonials";
import BlockHead from "./BlockHead";
import ReviewPager from "./ReviewPager";
import styles from "./ReviewWall.module.css";

/** Every review, in pages of nine (ReviewPager), each on a light card with
 *  the Google attribution (G, author, stars, date/link when synced).
 *  Chauffeur names are scrubbed in lib/data/testimonials. */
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
        <ReviewPager reviews={reviews} />
      </div>
    </Section>
  );
}
