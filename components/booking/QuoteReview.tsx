import Heading from "@/components/ui/Heading";
import { reviewSections, type QuoteValues } from "@/lib/data/quote";
import styles from "./QuoteForm.module.css";

/** Step 4: what will be sent, grouped like the client's review step. */
export default function QuoteReview({ values, onEdit }: { values: QuoteValues; onEdit: (step: number) => void }) {
  return (
    <div className={styles.review}>
      {reviewSections(values).map((section) => (
        <section key={section.title} className={styles.reviewSection} aria-label={section.title}>
          <div className={styles.reviewHead}>
            <Heading level="h3">{section.title}</Heading>
            <button type="button" className={styles.editBtn} onClick={() => onEdit(section.step)}>
              Edit<span className="srOnly"> {section.title.toLowerCase()}</span>
            </button>
          </div>
          <dl className={styles.reviewList}>
            {section.rows.map(([label, value]) => (
              <div key={label} className={styles.reviewRow}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
