import type { ReactNode } from "react";
import Kicker from "@/components/ui/Kicker";
import Heading from "@/components/ui/Heading";
import JsonLd from "@/components/ui/JsonLd";
import { faqJsonLd } from "@/lib/seo/schema";
import { cn } from "@/lib/utils/cn";
import styles from "./Faq.module.css";

/**
 * FAQ block (home v3): Kicker + compact H2 on the left, native <details>
 * rows inside one paper card on the right (stays paper on dark bands). No JS.
 * Matching FAQPage schema.
 */
export default function Faq({
  title = "Questions Before You Travel",
  kicker = "Questions",
  items,
  id = "faq-title",
  className,
}: {
  title?: string;
  kicker?: ReactNode;
  items: readonly { question: string; answer: string }[];
  id?: string;
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <div className={cn(styles.layout, className)}>
      <JsonLd data={faqJsonLd([...items])} />
      <header className={styles.head} data-reveal="">
        {kicker ? (
          <Kicker icon="chat" className={styles.kicker}>
            {kicker}
          </Kicker>
        ) : null}
        <Heading level="h2" id={id} className={styles.title}>
          {title}
        </Heading>
      </header>
      <div className={styles.list} data-reveal="">
        {items.map((f) => (
          <details key={f.question} className={styles.item} name="faq">
            <summary className={styles.summary}>
              <span>{f.question}</span>
              <span className={styles.icon} aria-hidden="true" />
            </summary>
            <p className={styles.answer}>{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
