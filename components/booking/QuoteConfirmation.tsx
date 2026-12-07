"use client";

import { useSyncExternalStore } from "react";
import Heading from "@/components/ui/Heading";
import LineIcon from "@/components/ui/LineIcon";
import { parseConfirmation, readConfirmation } from "./confirmation";
import styles from "./QuoteConfirmation.module.css";

const subscribe = () => () => {};

/**
 * /thank-you/: the summary of the request just sent in this tab (from
 * sessionStorage, written by QuoteForm after a 2xx). Renders nothing on a
 * direct visit. Does not push any analytics event: the conversion is
 * tracked by the form, not by this page.
 */
export default function QuoteConfirmation() {
  const raw = useSyncExternalStore(subscribe, readConfirmation, () => null);
  const data = parseConfirmation(raw);
  if (!data) return null;
  return (
    <section className={styles.card} aria-labelledby="quote-summary-title">
      <div className={styles.head}>
        <span className={styles.icon} aria-hidden="true">
          <LineIcon name="check" size={22} />
        </span>
        <div>
          <Heading level="h3" as="h2" id="quote-summary-title">
            Your request summary
          </Heading>
          <p className={styles.ref}>
            Reference <strong>{data.reference}</strong>
          </p>
        </div>
      </div>
      <dl className={styles.list}>
        {data.rows.map(([label, value]) => (
          <div key={label} className={styles.row}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>
        {data.confirmationSent
          ? "We also sent a copy of this request to your email. If you do not see it, check your spam folder."
          : "Keep this reference handy if you call us about this trip."}
      </p>
    </section>
  );
}
