import { cn } from "@/lib/utils/cn";
import styles from "./CurbLine.module.css";

/**
 * The curb line (spec §1): one gold horizontal rule, the floor the cars stand
 * on and the meeting point. Gold on dark, gold deep on light. Decorative, so
 * hidden from assistive tech. `data-curb` is the hook for the motion pass
 * (scaleX 0 → 1 from the left, spec §7).
 */
export default function CurbLine({
  tone = "dark",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return <span data-curb="" aria-hidden="true" className={cn(styles.line, tone === "light" && styles.onLight, className)} />;
}
