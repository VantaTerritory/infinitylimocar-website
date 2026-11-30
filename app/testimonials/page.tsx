import ReviewWall from "@/components/sections/company/ReviewWall";
import Button from "@/components/ui/Button";
import PageHero from "@/components/sections/shared/PageHero";
import { REVIEWS, REVIEW_SUMMARY } from "@/lib/data/testimonials";
import { getPage, pageMetadata } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import styles from "./page.module.css";

const PATH = "/testimonials";

export const metadata = pageMetadata(PATH);

/** v2 bands. Hero photo: real session photo of Infinity chauffeurs (the
 *  former wedding image/video was suspected AI and is retired). */
export default function Page() {
  const page = getPage(PATH);
  return (
    <main>
      <PageHero
        layout="band"
        eyebrow="Client reviews"
        title={page.h1}
        lead="What travelers, assistants and planners say after riding with Infinity Limo Car. Every review is published on Google, where you can read them all."
        image="/images/photos/session/infinity-limo-washington-dc-professional-chauffeur-service-0724.webp"
        imageAlt="Infinity chauffeurs in dark suits standing by black Cadillac Escalades"
        imageClassName={styles.heroImg}
        caption="Infinity chauffeurs · Cadillac Escalade"
        actions={
          <>
            <Button href={siteConfig.reviews.google} arrow target="_blank" rel="noopener noreferrer">
              Read on Google<span className="srOnly"> (opens in a new tab)</span>
            </Button>
            <Button href={siteConfig.reviews.yelp} variant="outline" tone="dark" target="_blank" rel="noopener noreferrer">
              Read on Yelp<span className="srOnly"> (opens in a new tab)</span>
            </Button>
          </>
        }
      >
        <p className={styles.summary}>
          <span className={styles.rating}>{REVIEW_SUMMARY.rating}</span>
          <span className="srOnly"> out of 5 stars, </span>
          <span className={styles.stars} aria-hidden="true">
            ★★★★★
          </span>
          <span>
            {REVIEW_SUMMARY.count} reviews on {REVIEW_SUMMARY.source}
          </span>
        </p>
      </PageHero>
      <ReviewWall reviews={REVIEWS} />
    </main>
  );
}
