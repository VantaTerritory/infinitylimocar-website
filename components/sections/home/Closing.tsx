import Image from "next/image";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import { siteConfig } from "@/lib/site-config";
import styles from "./Closing.module.css";

/** Closing band of the home (spec §3.7): B/W photo in an inset rounded frame
 *  on onyx + quote CTA. Replaces the footer's quote band on the home. */
export default function Closing() {
  return (
    <section className={styles.band} data-tone="onyx" aria-labelledby="closing-title">
      <div className={styles.frame}>
        <Image
          src="/images/photos/session/infinity-limo-luxury-fleet-washington-dc-bottom-hero-sharp.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.img}
          data-parallax=""
        />
        <div className={`container ${styles.content}`} data-reveal="">
          <Heading level="h2" id="closing-title" className={styles.title}>
            Tell us the flight, the address or the date.
          </Heading>
          <div className={styles.actions}>
            <Button href="/get-a-quote" variant="primary" size="lg" arrow>
              {siteConfig.cta.pricing}
            </Button>
            <Button href={`tel:${siteConfig.phone.tel}`} variant="outline" tone="dark" size="lg">
              {siteConfig.cta.call}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
