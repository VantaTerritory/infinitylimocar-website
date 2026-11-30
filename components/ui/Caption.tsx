import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./Caption.module.css";

/**
 * Reportage photo caption, "Place · Vehicle" (spec §2.2). Only on photos of a
 * recognizable place; a place taken only from a file name waits for AD.
 * tone: muted ink on light, ivory 70% on dark.
 */
export default function Caption({
  children,
  tone = "light",
  as: Tag = "p",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  as?: "p" | "figcaption" | "span";
  className?: string;
}) {
  return <Tag className={cn(styles.caption, tone === "dark" && styles.onDark, className)}>{children}</Tag>;
}
