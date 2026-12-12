import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

/**
 * "The plan builds up" (ProcessLine, `data-process`). Called by motion.ts,
 * which owns the triggers, the reduced-motion gate and the cleanup.
 *
 * The curb line draws (left → right on desktop, top → bottom on mobile).
 * When it reaches a node, the node fills gold, its card rises in and the
 * card's plan pieces (`data-chip`) appear 60ms apart; on the review card the
 * rows (`data-tick`) tick in sequence and the pill (`data-land`) lands last.
 * Steps play in order: a step that enters before an earlier one (anchor
 * jump, scroll up) first plays the ones above it. Only transform and opacity.
 *
 * Desktop: one row, every step enters at once, the whole sequence is ~1.4s.
 * Mobile: each step plays as it scrolls in, the line growing to its node.
 */

/** Emil's ease-out (strong start, soft settle) for the small pieces. */
const PIECE_EASE = "processPiece";
const PIECE = 0.26;
const STAGGER = 0.06;
/** Time for the line to cross the whole track. */
const LINE = 0.9;

export interface ProcessTrack {
  track: HTMLElement;
  line: HTMLElement | null;
  steps: HTMLElement[];
  vertical: boolean;
}

export function processTracks(root: HTMLElement): ProcessTrack[] {
  return [...root.querySelectorAll<HTMLElement>("[data-process]")].map((track) => {
    const line = track.querySelector<HTMLElement>("[data-curb]");
    const r = line?.getBoundingClientRect();
    return {
      track,
      line,
      steps: [...track.querySelectorAll<HTMLElement>("[data-process-step]")],
      vertical: !!r && r.height > r.width,
    };
  });
}

const parts = (step: HTMLElement) => ({
  fill: step.querySelector<HTMLElement>("[data-process-fill]"),
  drop: step.querySelector<HTMLElement>("[data-process-drop]"),
  card: step.querySelector<HTMLElement>("[data-process-card]"),
  chips: [...step.querySelectorAll<HTMLElement>("[data-chip]")],
  ticks: [...step.querySelectorAll<HTMLElement>("[data-tick]")],
  marks: [...step.querySelectorAll<HTMLElement>("[data-tick-mark]")],
  land: step.querySelector<HTMLElement>("[data-land]"),
});

/** Starting state, set from JS only (no JS = everything visible). */
export function hideProcess({ line, steps, vertical }: ProcessTrack) {
  if (!CustomEase.get(PIECE_EASE)) CustomEase.create(PIECE_EASE, "0.23,1,0.32,1");
  if (line) gsap.set(line, vertical ? { scaleY: 0, transformOrigin: "50% 0%" } : { scaleX: 0, transformOrigin: "0% 50%" });
  steps.forEach((step) => {
    const p = parts(step);
    if (p.fill) gsap.set(p.fill, { scale: 0 });
    if (p.drop) gsap.set(p.drop, { scaleY: 0, transformOrigin: "50% 0%" });
    if (p.card) gsap.set(p.card, { opacity: 0, y: 12 });
    gsap.set([...p.chips, ...p.ticks], { opacity: 0, y: 4 });
    gsap.set(p.marks, { scale: 0.5 });
    if (p.land) gsap.set(p.land, { opacity: 0, y: 6, scale: 0.96 });
  });
}

/** Where a step's node sits along the line, 0..1. */
function position({ line, vertical }: ProcessTrack, step: HTMLElement) {
  const node = step.querySelector<HTMLElement>("[data-process-fill]")?.parentElement;
  if (!line || !node) return 0;
  // The line is scaled to 0 right now: measure its box without the transform.
  const l = { left: line.offsetLeft, top: line.offsetTop, w: line.offsetWidth, h: line.offsetHeight };
  const track = line.offsetParent as HTMLElement | null;
  const tr = track?.getBoundingClientRect();
  const nr = node.getBoundingClientRect();
  if (!tr) return 0;
  const at = vertical ? nr.top + nr.height / 2 - tr.top - l.top : nr.left + nr.width / 2 - tr.left - l.left;
  const len = vertical ? l.h : l.w;
  return len > 0 ? Math.min(1, Math.max(0, at / len)) : 0;
}

/** The sequence of one step, starting `at` seconds from now (the line reaches its node). */
function playStep(step: HTMLElement, at: number, expo: string) {
  const p = parts(step);
  const tl = gsap.timeline({ delay: at, defaults: { overwrite: "auto" } });
  if (p.fill) tl.to(p.fill, { scale: 1, duration: PIECE, ease: PIECE_EASE, clearProps: "transform" }, 0);
  if (p.drop) tl.to(p.drop, { scaleY: 1, duration: 0.18, ease: "none", clearProps: "transform" }, 0.04);
  if (p.card) tl.to(p.card, { opacity: 1, y: 0, duration: 0.5, ease: expo, clearProps: "opacity,transform" }, 0.08);
  if (p.chips.length) tl.to(p.chips, { opacity: 1, y: 0, duration: PIECE, ease: PIECE_EASE, stagger: STAGGER, clearProps: "opacity,transform" }, 0.18);
  const tickAt = 0.18 + STAGGER;
  p.ticks.forEach((row, i) => {
    const t = tickAt + i * 0.09;
    tl.to(row, { opacity: 1, y: 0, duration: PIECE, ease: PIECE_EASE, clearProps: "opacity,transform" }, t);
    if (p.marks[i]) tl.to(p.marks[i], { scale: 1, duration: PIECE, ease: PIECE_EASE, clearProps: "transform" }, t + 0.06);
  });
  if (p.land) tl.to(p.land, { opacity: 1, y: 0, scale: 1, duration: PIECE, ease: PIECE_EASE, clearProps: "opacity,transform" }, tickAt + p.ticks.length * 0.09 + 0.06);
  return tl;
}

/**
 * A player for one track: `play(step)` plays every step up to that one, in
 * order, each starting when the line reaches its node. A late (watchdog)
 * trigger plays the same way: the sequence is short and never blocks content.
 */
export function processPlayer(pt: ProcessTrack, expo: string) {
  let played = -1;
  let lineAt = 0; // line progress already queued, 0..1
  let freeAt = 0; // performance.now() (s) when the queued line arrives
  return (step: HTMLElement) => {
    const index = pt.steps.indexOf(step);
    const now = performance.now() / 1000;
    for (let i = played + 1; i <= index; i++) {
      const to = position(pt, pt.steps[i]);
      const start = Math.max(now + (played < 0 && i === 0 ? 0.1 : 0), freeAt);
      const dur = Math.max(0.12, (to - lineAt) * LINE);
      if (pt.line) {
        const prop = pt.vertical ? "scaleY" : "scaleX";
        gsap.to(pt.line, { [prop]: to, duration: dur, delay: start - now, ease: "none", overwrite: false });
      }
      freeAt = start + dur;
      lineAt = to;
      playStep(pt.steps[i], freeAt - now, expo);
    }
    played = Math.max(played, index);
    if (played === pt.steps.length - 1 && pt.line && lineAt < 1) {
      const prop = pt.vertical ? "scaleY" : "scaleX";
      gsap.to(pt.line, { [prop]: 1, duration: (1 - lineAt) * LINE, delay: freeAt - now, ease: "none", overwrite: false, clearProps: "transform" });
      lineAt = 1;
    }
  };
}
