import GoogleIcon from "@/components/ui/GoogleIcon";
import Section from "@/components/ui/Section";
import type { Review } from "@/lib/data/testimonials";
import BlockHead from "./BlockHead";
import styles from "./ReviewWall.module.css";

/** Every review, server-rendered in CSS columns (masonry without JS), each
 *  on a light card (home v3). No per-review stars: the 5.0 rating is stated
 *  once in the hero. Chauffeur names are scrubbed in lib/data/testimonials. */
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
        <ul className={styles.wall}>
          {reviews.map((r, i) => (
            <li key={`${r.author}-${i}`} className={styles.item}>
              <figure className={styles.card}>
                <blockquote className={styles.quote}>
                  <p>“{r.text}”</p>
                </blockquote>
                <figcaption className={styles.author}>
                  <GoogleIcon size={16} className={styles.g} />
                  <span>
                    {r.author}
                    <span className={styles.source}> · Google review</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
