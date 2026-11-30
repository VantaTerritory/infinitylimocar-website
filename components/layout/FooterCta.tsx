"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The footer's small quote card, except where it would point back to the
 *  quote flow itself (quote, thank-you). */
const OWN_CLOSING = new Set(["/get-a-quote", "/thank-you"]);

export default function FooterCta({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return OWN_CLOSING.has(path) ? null : <>{children}</>;
}
