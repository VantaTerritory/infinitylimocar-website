import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import LineIcon, { type LineIconName } from "./LineIcon";
import styles from "./Kicker.module.css";

/** Home v3 eyebrow: a small gold line icon + a sentence-case label. */
export default function Kicker({
  icon,
  children,
  tone = "light",
  className,
}: {
  icon: LineIconName;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn(styles.kicker, tone === "dark" && styles.onDark, className)}>
      <LineIcon name={icon} size={18} className={styles.icon} />
      <span>{children}</span>
    </p>
  );
}
