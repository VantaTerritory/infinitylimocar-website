import type { ReactNode } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import type { LineIconName } from "@/components/ui/LineIcon";
import type { Membership } from "@/lib/content/company";
import { cn } from "@/lib/utils/cn";
import BlockHead from "./BlockHead";
import blocks from "./blocks.module.css";
import styles from "./MembershipGrid.module.css";

/**
 * Memberships and credentials as light cards (official logos pending):
 * acronym in the display face, full name, one line, and the public profile
 * link where one exists so clients can verify it. Head on the left from
 * 1000px; works on ivory and onyx (`tone`).
 */
export default function MembershipGrid({
  id,
  icon = "award",
  kicker,
  title,
  lead,
  items,
  tone = "light",
  className,
}: {
  id: string;
  icon?: LineIconName;
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  items: readonly Membership[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn(blocks.split, className)}>
      <BlockHead id={id} icon={icon} kicker={kicker} title={title} lead={lead} tone={tone} />
      <ul className={styles.list} data-reveal-stagger="">
        {items.map((m) => (
          <li key={m.name} className={styles.card}>
            {m.short ? (
              <span className={styles.short} aria-hidden="true">
                {m.short}
              </span>
            ) : null}
            <span className={styles.name}>{m.name}</span>
            <span className={styles.text}>{m.text}</span>
            {m.href ? (
              <a href={m.href} className={styles.link} target="_blank" rel="noopener noreferrer">
                Public profile
                <span className={styles.go} aria-hidden="true">
                  <ArrowIcon size={11} />
                </span>
                <span className="srOnly"> for {m.name} (opens in a new tab)</span>
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
