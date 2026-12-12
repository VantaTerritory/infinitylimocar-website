"use client";

import { useRef, useState } from "react";
import ReviewMeta from "@/components/ui/ReviewMeta";
import type { Review } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils/cn";
import styles from "./ReviewWall.module.css";

/** Long reviews are clamped; this many characters or more get "Read more". */
const LONG = 320;

/**
 * Reviews in pages (feedback 12 dic: one wall of 100 reviews was too much to
 * read). A short page of cards on an even grid, long texts clamped with
 * "Read more", and numbered pagination that scrolls back to the top of the
 * list.
 */
export default function ReviewPager({ reviews, perPage = 9 }: { reviews: readonly Review[]; perPage?: number }) {
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const pages = Math.max(1, Math.ceil(reviews.length / perPage));
  const shown = reviews.slice(page * perPage, page * perPage + perPage);

  const go = (next: number) => {
    if (next < 0 || next >= pages || next === page) return;
    setPage(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div ref={top} className={styles.pager}>
      <p className={styles.count} aria-live="polite">
        Showing {page * perPage + 1} to {page * perPage + shown.length} of {reviews.length}
      </p>
      <ul key={page} className={styles.grid}>
        {shown.map((r, i) => (
          <li key={`${r.author}-${page}-${i}`} className={styles.item}>
            <Card review={r} />
          </li>
        ))}
      </ul>
      {pages > 1 ? (
        <nav className={styles.pagination} aria-label="Review pages">
          <button type="button" className={styles.step} onClick={() => go(page - 1)} disabled={page === 0}>
            Previous
          </button>
          <span className={styles.compact} aria-hidden="true">
            {page + 1} / {pages}
          </span>
          <ol className={styles.numbers}>
            {Array.from({ length: pages }, (_, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={cn(styles.number, i === page && styles.numberCurrent)}
                  aria-current={i === page ? "page" : undefined}
                  aria-label={`Page ${i + 1}`}
                  onClick={() => go(i)}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className={styles.step} onClick={() => go(page + 1)} disabled={page === pages - 1}>
            Next
          </button>
        </nav>
      ) : null}
    </div>
  );
}

function Card({ review }: { review: Review }) {
  const [open, setOpen] = useState(false);
  const long = review.text.length >= LONG;
  return (
    <figure className={styles.card}>
      <span className={styles.mark} aria-hidden="true">
        “
      </span>
      <blockquote className={cn(styles.quote, long && !open && styles.clamped)}>
        <p>{review.text}</p>
      </blockquote>
      {long ? (
        <button type="button" className={styles.more} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Show less" : "Read more"}
        </button>
      ) : null}
      <figcaption className={styles.author}>
        <ReviewMeta review={review} />
      </figcaption>
    </figure>
  );
}
