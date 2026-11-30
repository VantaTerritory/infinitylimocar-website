import Image from "next/image";
import BlockHead from "@/components/sections/company/BlockHead";
import InfoCards from "@/components/sections/company/InfoCards";
import Button from "@/components/ui/Button";
import Caption from "@/components/ui/Caption";
import Section from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";
import { CHOOSE_STEPS } from "./content";
import styles from "./HowWeChoose.module.css";

/** How dispatch matches the vehicle: real session photo + the four criteria
 *  as light cards on onyx (home v3). */
export default function HowWeChoose() {
  return (
    <Section tone="onyx" aria-labelledby="choose-title">
      <div className={styles.layout}>
        <figure className={styles.photo} data-reveal="">
          <div className={styles.frame}>
            <Image
              src="/images/photos/session/infinity-limo-washington-dc-sprinter-van-transportation-exterior-0137.webp"
              alt="Black Mercedes-Benz Sprinter van from the Infinity fleet under summer trees"
              fill
              sizes="(min-width: 1000px) 40vw, 100vw"
              className={styles.img}
            />
          </div>
          <Caption as="figcaption" tone="dark">
            Mercedes-Benz Sprinter
          </Caption>
        </figure>
        <div className={styles.text}>
          <BlockHead
            id="choose-title"
            icon="route"
            kicker="How we choose"
            title="The right vehicle starts with your itinerary"
            lead="Tell us four things and dispatch matches the vehicle, or the combination of vehicles, to the trip."
            tone="dark"
          />
          <InfoCards items={CHOOSE_STEPS} icons={["users", "bag", "route", "star"]} />
          <div className={styles.actions}>
            <Button href="/get-a-quote" size="lg" arrow>
              {siteConfig.cta.quote}
            </Button>
            <Button href="/group-transportation-in-washington-dc" variant="outline" tone="dark" size="lg">
              Plan group transportation
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
