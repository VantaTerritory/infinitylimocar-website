import LineIcon from "@/components/ui/LineIcon";
import Section from "@/components/ui/Section";
import BlockHead from "@/components/sections/company/BlockHead";
import { FLEET } from "@/lib/data/fleet";
import { BEST_FOR } from "./content";
import styles from "./FleetTable.module.css";

/** Side-by-side comparison. Under 640px each row stacks into a labeled block
 *  (no horizontal scroll on phones). */
export default function FleetTable() {
  return (
    <Section tone="quiet" aria-labelledby="compare-title">
      <div className={styles.layout}>
      <BlockHead
        id="compare-title"
        icon="users"
        kicker="Side by side"
        title="Compare the fleet"
        lead="Capacities are maximums for the class; the confirmed model and luggage fit depend on your itinerary."
      />
      <div className={styles.card} data-reveal="">
      <table className={styles.table}>
        <caption className="srOnly">Passengers, luggage and best use for each vehicle class</caption>
        <thead>
          <tr>
            <th scope="col">Vehicle</th>
            <th scope="col">
              <span className={styles.colIcon}>
                <LineIcon name="users" size={16} className={styles.icon} />
                Passengers
              </span>
            </th>
            <th scope="col">
              <span className={styles.colIcon}>
                <LineIcon name="bag" size={16} className={styles.icon} />
                Bags
              </span>
            </th>
            <th scope="col">Best for</th>
          </tr>
        </thead>
        <tbody>
          {FLEET.map((v) => (
            <tr key={v.slug}>
              <th scope="row" className={styles.vehicle}>
                <a href={`#${v.slug}`}>{v.name}</a>
              </th>
              <td data-label="Passengers">{v.passengers}</td>
              <td data-label="Bags">{v.bags}</td>
              <td data-label="Best for" className={styles.best}>
                {BEST_FOR[v.slug] ?? "On request"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      </div>
    </Section>
  );
}
