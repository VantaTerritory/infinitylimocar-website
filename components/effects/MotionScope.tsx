"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { pageEnter, setupMotion } from "./motion";
import styles from "./MotionScope.module.css";

/** Current and previous page paths. No previous page = first load, which is never faded (no flash at hydration). */
let currentPath: string | null = null;
let previousPath: string | null = null;

/**
 * Wraps each route's page (mounted by app/template.tsx, so it remounts on every
 * navigation). Sets up the page's scroll motion (./motion.ts) and tears all of
 * it down on route change: observers, tweens, ScrollTriggers, inline styles.
 * On client navigations the new <main> fades in. The wrapper is
 * `display: contents`, so it adds no box to the layout.
 */
export default function MotionScope({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      // Strict Mode mounts twice: both runs see the same previous page.
      if (pathname !== currentPath) {
        previousPath = currentPath;
        currentPath = pathname;
      }
      if (previousPath !== null) pageEnter(root);
      const cleanup = setupMotion(root);
      return cleanup;
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={styles.scope}>
      {children}
    </div>
  );
}
