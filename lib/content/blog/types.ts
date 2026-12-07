import type { QuotePreset } from "@/lib/data/quote";

/** A run of text inside a paragraph or list item. Links are site-relative,
 *  `tel:` or external (https). */
export type BlogInline = string | { text: string; href: string; strong?: boolean } | { text: string; strong: true };

export type BlogBlock =
  | { type: "p"; content: BlogInline[] }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: BlogInline[][] };

export interface BlogPostData {
  slug: string;
  /** On-page H1 (WordPress post title). */
  title: string;
  /** <title> as Rank Math served it on the live page. */
  seoTitle: string;
  /** Meta description as Rank Math served it on the live page. */
  description: string;
  /** ISO 8601, UTC (the WordPress site runs on UTC). */
  datePublished: string;
  dateModified: string;
  category: string;
  /** Real session photo. The WordPress featured images were stock / AI and are not used. */
  image?: { src: string; alt: string; bw?: boolean };
  /** Service page the post leads to (closing CTA). */
  related: { href: string; label: string };
  /** Closing CTA copy and the quote form preset it opens with. */
  cta: { title: string; text: string; label: string; preset: QuotePreset };
  body: BlogBlock[];
}

export interface BlogPost extends BlogPostData {
  /** Root-level URL kept from WordPress, with trailing slash: "/<slug>/". */
  path: string;
}
