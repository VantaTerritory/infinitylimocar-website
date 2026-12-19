"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./HeroMedia.module.css";

/**
 * Hero media (spec §4.3 / §4.4): a muted film, or until it exists, a
 * crossfade of real B/W stills. Content, not decoration: the first frame is
 * the LCP and the poster, so the hero is never an empty box (no JS, video
 * error, reduced motion: the first frame stays).
 *
 *  - Stills 2..n mount only after window `load`, lazily.
 *  - Autoplay unless `prefers-reduced-motion: reduce` or Save-Data; then the
 *    first frame stays and the play button starts it (WCAG 2.2.2).
 *  - Pauses while the hero is out of the viewport.
 *  - Video: the source is chosen with matchMedia before `src` is set, so only
 *    one file downloads.
 * Per-frame object-position comes in through `className` (no inline styles).
 */
export interface HeroStill {
  src: string;
  width: number;
  height: number;
  /** Positions the crop (object-position, desktop + mobile) from the caller's CSS module. */
  className?: string;
  /** "Place · Vehicle"; omit when the place is not confirmed. */
  caption?: string;
}

export interface HeroVideo {
  desktop: string;
  mobile: string;
}

const FRAME_MS = 7000;

const reduceQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduce(cb: () => void) {
  const mq = window.matchMedia(reduceQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
/** Reduced motion or Save-Data: no autoplay. Server snapshot: no autoplay. */
function getNoAutoplay() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return window.matchMedia(reduceQuery).matches || Boolean(saveData);
}

export default function HeroMedia({
  stills,
  video,
  sizes = "100vw",
  className,
  captionClassName,
  controlClassName,
}: {
  stills: readonly HeroStill[];
  video?: HeroVideo;
  sizes?: string;
  className?: string;
  captionClassName?: string;
  controlClassName?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const noAutoplay = useSyncExternalStore(subscribeReduce, getNoAutoplay, () => true);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [index, setIndex] = useState(0);

  const playing = userPaused === null ? !noAutoplay : !userPaused;
  const animated = Boolean(video) || stills.length > 1;

  // Later frames wait for the page `load` (the first frame is the LCP).
  useEffect(() => {
    const done = () => setLoaded(true);
    if (document.readyState === "complete") {
      const id = requestAnimationFrame(done);
      return () => cancelAnimationFrame(id);
    }
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Stills: advance while playing, visible and loaded.
  useEffect(() => {
    if (video || stills.length < 2 || !playing || !inView || !loaded) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % stills.length), FRAME_MS);
    return () => window.clearInterval(id);
  }, [video, stills.length, playing, inView, loaded]);

  // Video: pick one source, then play/pause with the same state. The source
  // is set only after window `load`: on mobile the 2 MB file otherwise competes
  // with the page's own CSS/JS/fonts and pushed LCP to ~4 s (Lighthouse,
  // 18-dec). The poster (still 0) covers the wait.
  useEffect(() => {
    const el = videoRef.current;
    if (!video || !el || !loaded) return;
    if (!el.getAttribute("src")) {
      el.src = window.matchMedia("(min-width: 900px)").matches ? video.desktop : video.mobile;
    }
    if (playing && inView) el.play().catch(() => undefined);
    else el.pause();
  }, [video, playing, inView, loaded]);

  const active = stills[video ? 0 : index];

  return (
    <div ref={rootRef} className={cn(styles.root, className)}>
      <div className={styles.frames} aria-hidden="true" data-parallax="top">
        {stills.map((s, i) =>
          i === 0 || (loaded && !video) ? (
            <Image
              key={s.src}
              src={s.src}
              alt=""
              fill
              sizes={sizes}
              preload={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              className={cn(styles.frame, s.className, (video ? i === 0 : i === index) && styles.frameActive)}
            />
          ) : null
        )}
        {video ? (
          <video
            ref={videoRef}
            className={cn(styles.video, stills[0]?.className)}
            muted
            playsInline
            loop
            preload="metadata"
            // No `poster`: it fetched the raw 1920 px still at high priority
            // on top of the next/image copy underneath (Lighthouse 18-dec). A
            // video with no frame yet is transparent, so still 0 shows through.
          />
        ) : null}
        {video ? <span className={styles.grain} /> : null}
      </div>

      {active?.caption ? (
        <p className={cn(styles.caption, captionClassName)} aria-hidden="true">
          {active.caption}
        </p>
      ) : null}

      {animated ? (
        <button
          type="button"
          className={cn(styles.control, controlClassName)}
          aria-label={`${playing ? "Pause" : "Play"} background ${video ? "video" : "photos"}`}
          onClick={() => setUserPaused(playing)}
        >
          <span className={playing ? styles.iconPause : styles.iconPlay} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
