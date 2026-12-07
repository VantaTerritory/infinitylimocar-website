import { prefillQuery } from "@/lib/data/quote";
import { POSTS } from "./posts";
import { BLOG_SLUGS } from "./slugs";
import type { BlogBlock, BlogInline, BlogPost } from "./types";

export type { BlogBlock, BlogInline, BlogPost } from "./types";

/** Blog index path. */
export const BLOG_PATH = "/blog/";

/** Every migrated post, newest first. URLs stay at the root, as on WordPress. */
export const BLOG_POSTS: readonly BlogPost[] = POSTS.map((p) => ({ ...p, path: `/${p.slug}/` }));

if (POSTS.length !== BLOG_SLUGS.length || POSTS.some((p) => !(BLOG_SLUGS as readonly string[]).includes(p.slug))) {
  throw new Error("lib/content/blog: slugs.ts is out of step with posts.ts");
}

export function getPost(slug: string): BlogPost {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

const inlineText = (c: BlogInline[]) => c.map((s) => (typeof s === "string" ? s : s.text)).join("");

const blockText = (b: BlogBlock) =>
  b.type === "p" ? inlineText(b.content) : b.type === "ul" ? b.items.map(inlineText).join(" ") : b.text;

/** Minutes at ~230 words per minute. */
export function readingMinutes(post: BlogPost): number {
  const words = post.body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** "October 26, 2026" (dates are stored in UTC). */
export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** Quote page with the post's preset (lib/data/quote.ts PREFILL_FIELDS). */
export function postQuoteHref(post: BlogPost): string {
  const query = prefillQuery(post.cta.preset);
  return query ? `/get-a-quote/?${query}` : "/get-a-quote/";
}

/** Other posts to read next: same category first, then the newest. */
export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, count);
}
