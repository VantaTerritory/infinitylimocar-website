import type { ReactNode } from "react";
import MotionScope from "@/components/effects/MotionScope";

/** Remounts on every navigation: page entrance + per-page scroll motion (spec §7). */
export default function Template({ children }: { children: ReactNode }) {
  return <MotionScope>{children}</MotionScope>;
}
