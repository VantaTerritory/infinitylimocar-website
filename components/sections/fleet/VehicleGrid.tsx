import BlockHead from "@/components/sections/company/BlockHead";
import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import LineIcon from "@/components/ui/LineIcon";
import Section from "@/components/ui/Section";
import { OWN_FLEET, PARTNER_FLEET, type Vehicle } from "@/lib/data/fleet";
import { prefillQuery } from "@/lib/data/quote";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import FleetPhoto from "./FleetPhoto";
import { hasPhoto } from "./fleetPhotos";
import styles from "./VehicleGrid.module.css";

/**
 * /fleet in the home v3 language: the same card as the home FleetShowcase
 * (paper card, name in a notched tab cut into the photo, passengers
 * and bags, full-width gold CTA), here with the models and the use line.
 * Own vehicles on ivory, partner vehicles on onyx. Each card keeps the slug
 * as its id (/fleet/#sedan), the anchor the nav and the home use.
 */
function Card({ v }: { v: Vehicle }) {
  // The no-photo card already prints the models inside the frame; skip a
  // models line that only repeats the name.
  const showModels = hasPhoto(v.image) && v.models !== v.name;
  return (
    <article id={v.slug} className={styles.card} aria-labelledby={`${v.slug}-name`}>
      <div className={styles.media}>
        <FleetPhoto
          vehicle={v}
          arrive
          badge={false}
          typeName={false}
          sizes={v.partner ? "(min-width: 1100px) 320px, (min-width: 700px) 45vw, 100vw" : "(min-width: 1100px) 430px, (min-width: 700px) 48vw, 100vw"}
        />
        <h3 id={`${v.slug}-name`} className={styles.nameTab}>
          {v.name}
        </h3>
      </div>
      <div className={styles.body}>
        {showModels ? <p className={styles.models}>{v.models}</p> : null}
        <ul className={styles.specs}>
          <li>
            <LineIcon name="users" size={18} className={styles.specIcon} />
            <span>
              <b className="tabular">{v.passengers}</b> passengers
            </span>
          </li>
          <li>
            <LineIcon name="bag" size={18} className={styles.specIcon} />
            <span>
              <b className="tabular">{v.bags}</b> {v.bags === "1" ? "bag" : "bags"}
            </span>
          </li>
        </ul>
        <p className={styles.text}>{v.text}</p>
      </div>
      <Button
        href={`/get-a-quote/?${prefillQuery({ vehicle_category: v.quoteCategory })}`}
        variant="primary"
        size="md"
        block
        className={styles.cta}
      >
        Request this vehicle<span className="srOnly">: {v.name}</span>
      </Button>
    </article>
  );
}

export default function VehicleGrid() {
  return (
    <>
      <Section tone="ivory" aria-labelledby="own-title">
        <div className={styles.layout}>
          <BlockHead
            id="own-title"
            icon="car"
            kicker="Sedans, SUVs and Sprinters"
            title="Our own fleet"
            lead="Driven by Infinity chauffeurs. Tell us your preference and we confirm the exact model for your date."
          />
          <ul className={cn(styles.grid, styles.own)}>
            {OWN_FLEET.map((v) => (
              <li key={v.slug} className={styles.slot}>
                <Card v={v} />
              </li>
            ))}
            {/* The help card fills the last row: 2 of 3 columns after a row of
                one, or a full-width band when the cards fill every row (2 and
                3 columns). */}
            <li
              className={cn(
                styles.slot,
                OWN_FLEET.length % 3 === 1 && styles.helpWide,
                OWN_FLEET.length % 6 === 0 && styles.helpRow,
              )}
            >
              <aside className={styles.help} aria-labelledby="fleet-help-title" data-tone="onyx">
                <Kicker icon="route" tone="dark">
                  Not sure which one?
                </Kicker>
                <p id="fleet-help-title" className={styles.helpTitle}>
                  Tell us passengers, bags and the itinerary. Dispatch matches the vehicle.
                </p>
                <div className={styles.helpActions}>
                  <Button href="/get-a-quote" variant="primary" size="lg" arrow block>
                    {siteConfig.cta.match}
                  </Button>
                  <a href={`tel:${siteConfig.phone.tel}`} className={styles.helpPhone}>
                    <span className={styles.helpIcon} aria-hidden="true">
                      <LineIcon name="phone" size={18} />
                    </span>
                    <span>
                      <span className={styles.helpLabel}>24/7 office</span>
                      <span className={styles.helpNumber}>{siteConfig.phone.display}</span>
                    </span>
                  </a>
                </div>
              </aside>
            </li>
          </ul>
        </div>
      </Section>

      <Section tone="onyx" aria-labelledby="partner-title">
        <div className={styles.layout}>
          <BlockHead
            id="partner-title"
            icon="users"
            kicker="Partner operators"
            title="Through partner operators"
            lead="For a Maybach, a stretch limousine or a group above 14, we book a partner operator and stay your single point of contact."
            tone="dark"
          />
          <ul className={cn(styles.grid, styles.partner)}>
            {PARTNER_FLEET.map((v) => (
              <li key={v.slug} className={styles.slot}>
                <Card v={v} />
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
