import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hideProcess, processPlayer, processTracks } from "./process";

/**
 * Scroll motion for one page (spec §7), driven by data attributes so sections
 * stay server components. The HTML is always in its final, visible state:
 * hidden starting states are set here, from JS, only for elements below the
 * fold and only without `prefers-reduced-motion: reduce`. No JS, no motion,
 * nothing hidden.
 *
 *   data-reveal            block: y 16 → 0 + opacity, once, on entering (IO −12%)
 *   data-reveal-stagger    list: its direct children reveal in order (60ms apart)
 *   data-curb              the gold curb line draws in, scaleX 0 → 1 from the left
 *   data-process           process line: line draws, nodes fill, the plan builds (./process.ts)
 *   data-arrive            fleet photo arrives in profile: xPercent 8 → 0 + fade
 *   data-count             integer counts up from 0 (suffix kept: "13+")
 *   data-parallax          photo drifts yPercent −6 → 6 at scale 1.12 (scrub)
 *   data-parallax="top"    first-band photo: 0 → 6 while the band scrolls away
 *   data-parallax="cross"  a figure crossing a band edge moves against the scroll
 *
 * Entrances use IntersectionObserver, not ScrollTrigger: IO reads live layout,
 * so restored scroll, anchor jumps and late images cannot leave a block hidden
 * (the bug documented in the old Reveal.tsx). A watchdog still reveals anything
 * on screen that is somehow hidden after 2s. Parallax is the only ScrollTrigger
 * use, desktop only (≥ 900px); if it misfires a photo just stops drifting.
 */

gsap.registerPlugin(ScrollTrigger, CustomEase);

const REDUCE = "(prefers-reduced-motion: reduce)";
const DESKTOP = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";

export const prefersReducedMotion = () => window.matchMedia(REDUCE).matches;

interface Tokens {
  reveal: number;
  count: number;
  page: number;
  expo: string;
  out: string;
}

/** CSS time → seconds. The CSS minifier may rewrite "480ms" as ".48s". */
const seconds = (v: string, fallback: number) => {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return fallback;
  return v.trim().endsWith("ms") ? n / 1000 : n;
};

/** Easings and durations come from the CSS tokens in app/globals.css. */
export function readTokens(): Tokens {
  const css = getComputedStyle(document.documentElement);
  const curve = (name: string, id: string, fallback: string) => {
    const m = css.getPropertyValue(name).match(/cubic-bezier\(([^)]+)\)/);
    return CustomEase.get(id) ? id : (CustomEase.create(id, m ? m[1] : fallback), id);
  };
  return {
    reveal: seconds(css.getPropertyValue("--duration-reveal"), 0.7),
    count: seconds(css.getPropertyValue("--duration-count"), 1.2),
    page: seconds(css.getPropertyValue("--duration-slow"), 0.48),
    expo: curve("--ease-out-expo", "tokenOutExpo", "0.16,1,0.3,1"),
    out: curve("--ease-out", "tokenOut", "0.22,1,0.36,1"),
  };
}

const visible = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.top < window.innerHeight && r.bottom > 0;
};

/**
 * Calls `play` once per element when its trigger (the element itself, or
 * `triggerOf(el)`) enters the viewport, bottom edge pulled in 12%. Watchdog:
 * anything whose trigger is on screen and still pending after 2s plays
 * immediately, whatever went wrong.
 */
function onEnter(
  els: HTMLElement[],
  play: (el: HTMLElement, fast?: boolean) => void,
  triggerOf: (el: HTMLElement) => Element = (el) => el
) {
  if (!els.length) return () => {};
  const pending = new Map<Element, HTMLElement[]>();
  els.forEach((el) => {
    const t = triggerOf(el);
    pending.set(t, [...(pending.get(t) ?? []), el]);
  });
  const fire = (trigger: Element, fast = false) => {
    const group = pending.get(trigger);
    if (!group) return;
    pending.delete(trigger);
    io.unobserve(trigger);
    group.forEach((el) => play(el, fast));
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && fire(e.target)),
    { rootMargin: "0px 0px -12% 0px" }
  );
  pending.forEach((_, t) => io.observe(t));
  const watchdog = window.setInterval(() => {
    if (!pending.size) return window.clearInterval(watchdog);
    pending.forEach((_, t) => {
      const r = t.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) fire(t, true);
    });
  }, 2000);
  return () => {
    io.disconnect();
    window.clearInterval(watchdog);
  };
}

/** Inside a horizontal scroll rail (mobile fleet, vehicle rows, reviews): slides off to the side never "enter". */
const inRail = (el: HTMLElement) => {
  for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
    const o = getComputedStyle(n).overflowX;
    if ((o === "auto" || o === "scroll") && n.scrollWidth > n.clientWidth) return true;
  }
  return false;
};

/** Elements a reveal may hide: rendered, below the fold, not in a side-scrolling rail. */
const hideable = (els: Iterable<HTMLElement>) =>
  [...els].filter((el) => el.getClientRects().length > 0 && !visible(el) && !inRail(el));

/**
 * Sets up every effect inside `root`. Returns the cleanup: observers off,
 * tweens killed, ScrollTriggers and inline styles reverted, counters restored.
 */
export function setupMotion(root: HTMLElement) {
  if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") return () => {};

  const t = readTokens();
  const q = <T extends HTMLElement = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];
  const disposers: (() => void)[] = [];
  const ctx = gsap.context(() => {}, root);

  /* ─── Block reveal ─── */
  const blocks = hideable(q("[data-reveal]"));
  ctx.add(() => gsap.set(blocks, { opacity: 0, y: 16 }));
  disposers.push(
    onEnter(blocks, (el, fast) =>
      ctx.add(() =>
        gsap.to(el, { opacity: 1, y: 0, duration: fast ? t.page : t.reveal, ease: t.expo, overwrite: "auto", clearProps: "opacity,transform" })
      )
    )
  );

  /* ─── Staggered rows ─── */
  const lists = hideable(q("[data-reveal-stagger]"));
  const rowsOf = (list: HTMLElement) => [...list.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c.getClientRects().length > 0);
  ctx.add(() => lists.forEach((list) => gsap.set(rowsOf(list), { opacity: 0, y: 16 })));
  disposers.push(
    onEnter(lists, (list, fast) =>
      ctx.add(() =>
        gsap.to(rowsOf(list), {
          opacity: 1,
          y: 0,
          duration: fast ? t.page : t.reveal,
          ease: t.expo,
          stagger: fast ? 0 : 0.06,
          overwrite: "auto",
          clearProps: "opacity,transform",
        })
      )
    )
  );

  /* ─── Process line: the plan builds up step by step (below the fold only) ─── */
  const tracks = processTracks(root).filter((pt) => pt.steps.length > 0 && hideable([pt.track]).length > 0);
  ctx.add(() => tracks.forEach(hideProcess));
  tracks.forEach((pt) => {
    const play = processPlayer(pt, t.expo);
    disposers.push(onEnter(pt.steps, (step) => ctx.add(() => play(step))));
  });

  /* ─── Curb line draws in (also when already on screen: it is 1px and decorative) ─── */
  const curbs = q("[data-curb]").filter((el) => el.getClientRects().length > 0 && !inRail(el) && !el.closest("[data-process]"));
  ctx.add(() => gsap.set(curbs, { scaleX: 0, transformOrigin: "0% 50%" }));
  disposers.push(
    onEnter(curbs, (el, fast) =>
      ctx.add(() => gsap.to(el, { scaleX: 1, duration: fast ? t.page : t.reveal, delay: fast ? 0 : 0.15, ease: t.expo, clearProps: "transform" })),
    // The line is 0px tall and starts at 0 width: watch the block it sits in.
    (el) => el.parentElement ?? el
  )
  );

  /* ─── Fleet photo arrives like a car pulling up to the curb ─── */
  const cars = hideable(q("[data-arrive]"));
  ctx.add(() => gsap.set(cars, { xPercent: 8, opacity: 0 }));
  disposers.push(onEnter(cars, (el) => ctx.add(() => arrive(el, t))));

  /* ─── Counters (real figures only) ─── */
  const counters = q("[data-count]").filter((el) => /^\d+/.test(el.textContent ?? ""));
  const originals = new Map(counters.map((el) => [el, el.textContent ?? ""]));
  disposers.push(
    onEnter(counters, (el) => ctx.add(() => countUp(el, t))),
    () => originals.forEach((text, el) => (el.textContent = text))
  );

  /* ─── Parallax: desktop only, never under reduced motion ─── */
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    q("[data-parallax]").forEach((el) => {
      const kind = el.dataset.parallax;
      const trigger = el.parentElement ?? el;
      if (kind === "cross") {
        gsap.fromTo(el, { yPercent: 10 }, { yPercent: -6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      } else if (kind === "top") {
        gsap.fromTo(el, { yPercent: 0, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });
      } else {
        gsap.fromTo(el, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true } });
      }
    });
  });

  // ScrollTrigger caches positions: recompute once fonts and images settle.
  let alive = true;
  const refresh = () => alive && ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  if (document.readyState !== "complete") {
    window.addEventListener("load", refresh, { once: true });
    disposers.push(() => window.removeEventListener("load", refresh));
  }

  return () => {
    alive = false;
    disposers.forEach((d) => d());
    mm.revert();
    ctx.revert();
  };
}

/** Profile arrival: short horizontal travel and settle; the fade finishes in the first 40%. */
export function arrive(el: HTMLElement, t: Tokens = readTokens()) {
  return gsap
    .timeline({ defaults: { overwrite: "auto" } })
    .fromTo(el, { xPercent: 8 }, { xPercent: 0, duration: t.reveal, ease: t.out, clearProps: "transform" }, 0)
    .fromTo(el, { opacity: 0 }, { opacity: 1, duration: t.reveal * 0.4, ease: "none", clearProps: "opacity" }, 0);
}

/** 0 → value. The width is held for the count so nothing around it moves. */
function countUp(el: HTMLElement, t: Tokens) {
  const text = el.textContent ?? "";
  const m = text.match(/^(\d+)(.*)$/);
  if (!m) return;
  const target = Number(m[1]);
  const suffix = m[2];
  const width = el.getBoundingClientRect().width;
  gsap.set(el, { display: "inline-block", minWidth: width, textAlign: "right" });
  const state = { v: 0 };
  el.textContent = `0${suffix}`;
  return gsap.to(state, {
    v: target,
    duration: t.count,
    ease: t.out,
    onUpdate: () => {
      el.textContent = `${Math.round(state.v)}${suffix}`;
    },
    onComplete: () => {
      el.textContent = text;
      gsap.set(el, { clearProps: "display,minWidth,textAlign" });
    },
  });
}

/** Route entrance (spec §7): the new page's <main> rises 8px and fades in. No exit animation. */
export function pageEnter(root: HTMLElement) {
  if (prefersReducedMotion()) return;
  const main = root.querySelector("main");
  if (!main) return;
  const t = readTokens();
  return gsap.fromTo(main, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: t.page, ease: t.expo, clearProps: "opacity,transform" });
}
