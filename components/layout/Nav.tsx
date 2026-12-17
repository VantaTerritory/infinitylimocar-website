"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { BLOG_NAV_PATHS } from "@/lib/content/blog/slugs";
import { MAIN_NAV } from "@/lib/navigation";
import { SITE_PAGES } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import styles from "./Nav.module.css";

/** The bar sits transparent on the hero of every registered page that opens
 *  with a dark photo hero (home, PageHero, ServiceHero). Not on the pages that
 *  open on a light band, nor on unregistered paths (404). Blog pages open on
 *  the onyx BlogHeader band. */
const LIGHT_TOP = new Set(["/get-a-quote"]);
const OVERLAY_PATHS = new Set([...SITE_PAGES.map((p) => p.path).filter((p) => !LIGHT_TOP.has(p)), ...BLOG_NAV_PATHS]);

function subscribeScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}
const getScrolled = () => window.scrollY > 24;

/**
 * Header: a full-width bar with the links in a floating capsule (v3: onyx
 * 60% + blur over the hero, sand on ivory pages; the current page is a gold
 * pill) and a solid gold "Get a quote". On pages that open with an onyx hero
 * (home) the bar is transparent over the media and turns onyx 92% after 24px
 * of scroll; elsewhere it is a solid ivory bar.
 * Each menu item is a link to its hub plus a mega panel (hover on desktop,
 * click/keyboard via the same button). Mobile: full logo + the same "Get a quote" button as desktop + burger,
 * floating dark panel under the bar with the same tree (accordion), in the
 * site's tokens; tap outside, Escape or the burger closes it.
 */
export default function Nav() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, () => false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const panelId = useId();

  // Close everything on route change (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const enter = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const active = MAIN_NAV.find((item) => item.label === open && item.columns.length > 0);
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const overlay = OVERLAY_PATHS.has(path);
  /** Current page, ignoring the trailing slash (hrefs are written without it). */
  const here = (href: string) => (href.length > 1 ? href.replace(/\/+$/, "") : href) === path;
  /** A top item is current when the page is its own or any page in its menu. */
  const inMenu = (item: (typeof MAIN_NAV)[number]) =>
    here(item.href) ||
    pathname.startsWith(`${item.href}/`) ||
    item.columns.some((col) => here(col.title.href) || col.links.some((l) => here(l.href)));
  // Dark bar: over the hero (transparent at the top, onyx once scrolled).
  const dark = overlay;

  return (
    <header
      data-nav-overlay={overlay && path !== "/" ? "" : undefined}
      className={cn(
        styles.header,
        overlay && styles.overlay,
        dark ? styles.dark : styles.light,
        dark && (scrolled || active) && styles.solid
      )}
    >
      <div className="container">
        <div className={styles.bar} onMouseLeave={leave}>
          <Link href="/" className={styles.brand} aria-label={`${siteConfig.name}, home`}>
            {/* Full original lockup everywhere (feedback 17-dec: no short mark on mobile). */}
            <Logo variant="legacy" onDark={dark} priority className={styles.logo} />
          </Link>

          <nav aria-label="Main" className={styles.menu}>
            <ul className={styles.list}>
              {MAIN_NAV.map((item) => {
                const isOpen = open === item.label;
                const isCurrent = inMenu(item);
                return (
                  <li key={item.label} onMouseEnter={() => enter(item.label)}>
                    {item.columns.length > 0 ? (
                      // The label goes to the item's home section (or page);
                      // hover or the caret opens its mega panel.
                      <span className={cn(styles.item, styles.itemSplit, (isOpen || isCurrent) && styles.itemActive)}>
                        <Link href={item.href} className={styles.itemLink} onClick={() => setOpen(null)}>
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          className={styles.caretBtn}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          aria-label={`${item.label} menu`}
                          onClick={() => setOpen(isOpen ? null : item.label)}
                        >
                          <span aria-hidden="true">▾</span>
                        </button>
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(styles.item, isCurrent && styles.itemActive)}
                        aria-current={isCurrent ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a href={`tel:${siteConfig.phone.tel}`} className={styles.phone}>
              {siteConfig.phone.display}
            </a>
            <Button href="/get-a-quote" variant="primary" size="sm" arrow className={styles.cta}>
              {siteConfig.cta.quoteShort}
            </Button>
            <button
              type="button"
              className={cn(styles.roundBtn, styles.burger)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className={cn(styles.burgerLines, mobileOpen && styles.burgerOpen)} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className={cn(styles.mega, active && styles.megaOpen)}
          onMouseEnter={() => active && enter(active.label)}
          onMouseLeave={leave}
          hidden={!active}
        >
          {active ? (
            <div className={cn(styles.megaGrid, active.columns.length === 1 && styles.megaSingle)}>
              {active.columns.map((col) => (
                <div key={col.title.label} className={styles.megaCol}>
                  <Link href={col.title.href} className={styles.megaTitle} aria-current={here(col.title.href) ? "page" : undefined}>
                    {col.title.label}
                  </Link>
                  <ul className={styles.megaLinks}>
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href} aria-current={here(l.href) ? "page" : undefined}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* ─── Mobile menu: floating panel under the bar (feedback 7 dic) ─── */}
      {mobileOpen ? (
        <div className={styles.sheet}>
          <button
            type="button"
            className={styles.scrim}
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setMobileOpen(false)}
          />
          <nav aria-label="Mobile" className={styles.panel}>
            <ul className={styles.sheetList}>
              {MAIN_NAV.map((item) => {
                const expanded = mobileSection === item.label;
                const isCurrent = inMenu(item);
                const subId = `${panelId}-m-${item.label.toLowerCase()}`;
                return (
                  <li key={item.label}>
                    {item.columns.length > 0 ? (
                      <>
                        <div className={styles.sheetRow}>
                        <Link
                          href={item.href}
                          className={cn(styles.sheetTrigger, isCurrent && styles.sheetCurrent)}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          className={styles.sheetToggle}
                          aria-expanded={expanded}
                          aria-controls={subId}
                          aria-label={`${item.label} menu`}
                          onClick={() => setMobileSection(expanded ? null : item.label)}
                        >
                          <svg
                            className={cn(styles.chevron, expanded && styles.chevronOpen)}
                            viewBox="0 0 24 24"
                            width="18"
                            height="18"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        </div>
                        {expanded ? (
                          <div id={subId} className={styles.sheetSub}>
                            {item.columns.map((col) => (
                              <div key={col.title.label}>
                                <Link href={col.title.href} className={styles.sheetSubTitle} aria-current={here(col.title.href) ? "page" : undefined}>
                                  {col.title.label}
                                </Link>
                                <ul>
                                  {col.links.map((l) => (
                                    <li key={l.label}>
                                      <Link href={l.href} aria-current={here(l.href) ? "page" : undefined}>
                          {l.label}
                        </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(styles.sheetTrigger, isCurrent && styles.sheetCurrent)}
                        aria-current={isCurrent ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <a href={`tel:${siteConfig.phone.tel}`} className={styles.sheetCall}>
              <span>24/7 office</span>
              <span className={styles.sheetPhone}>{siteConfig.phone.display}</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
