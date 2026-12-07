import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import JsonLd from "@/components/ui/JsonLd";
import {
  BLOG_PATH,
  formatPostDate,
  postQuoteHref,
  readingMinutes,
  relatedPosts,
  type BlogBlock,
  type BlogInline,
  type BlogPost as Post,
} from "@/lib/content/blog";
import { blogPostingJsonLd } from "@/lib/content/blog/seo";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import BlogCard from "./BlogCard";
import BlogHeader from "./BlogHeader";
import styles from "./BlogPost.module.css";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Stable anchor ids for the h2s (the contents list links to them). */
function withAnchors(body: BlogBlock[]) {
  const seen = new Map<string, number>();
  return body.map((block) => {
    if (block.type !== "h2") return { block, id: undefined };
    const base = slugify(block.text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return { block, id: n ? `${base}-${n + 1}` : base };
  });
}

function Inline({ content }: { content: BlogInline[] }) {
  return (
    <>
      {content.map((seg, i) => {
        if (typeof seg === "string") return seg;
        const text = seg.strong ? <strong>{seg.text}</strong> : seg.text;
        if (!("href" in seg)) return <strong key={i}>{seg.text}</strong>;
        if (seg.href.startsWith("/")) {
          return (
            <Link key={i} href={seg.href}>
              {text}
            </Link>
          );
        }
        const external = seg.href.startsWith("http");
        return (
          <a key={i} href={seg.href} rel={external ? "noopener" : undefined}>
            {text}
          </a>
        );
      })}
    </>
  );
}

function Block({ block, id }: { block: BlogBlock; id?: string }): ReactNode {
  switch (block.type) {
    case "h2":
      return (
        <Heading level="h3" as="h2" id={id} className={styles.h2}>
          {block.text}
        </Heading>
      );
    case "h3":
      return (
        <Heading level="h3" as="h3" className={styles.h3}>
          {block.text}
        </Heading>
      );
    case "ul":
      return (
        <ul className={styles.list}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline content={item} />
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p>
          <Inline content={block.content} />
        </p>
      );
  }
}

/** Migrated WordPress post: title band, lifted photo, readable column with a
 *  sticky contents list on desktop, closing CTA and three posts to read next. */
export default function BlogPost({ post }: { post: Post }) {
  const blocks = withAnchors(post.body);
  const toc = blocks.filter((b) => b.id);
  const published = formatPostDate(post.datePublished);
  const modified = formatPostDate(post.dateModified);
  const more = relatedPosts(post);

  return (
    <main>
      <JsonLd data={blogPostingJsonLd(post)} />
      <BlogHeader kicker={post.category} title={post.title} rise={Boolean(post.image)}>
        <p className={styles.meta}>
          <span>{siteConfig.name}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.datePublished}>{published}</time>
          {modified !== published ? (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Updated <time dateTime={post.dateModified}>{modified}</time>
              </span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(post)} min read</span>
        </p>
      </BlogHeader>

      <div className={cn("container", styles.page, post.image && styles.lifted)}>
        {post.image ? (
          <figure className={styles.figure}>
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              preload
              sizes="(min-width: 1440px) 1360px, 100vw"
              className={cn(styles.img, post.image.bw && "bw")}
            />
          </figure>
        ) : null}

        <div className={styles.layout}>
          {toc.length > 2 ? (
            <nav className={styles.toc} aria-label="In this article">
              <p className={styles.tocTitle}>In this article</p>
              <ol>
                {toc.map(({ block, id }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{block.type === "h2" ? block.text : null}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <article className={styles.article} aria-labelledby="page-title">
            {blocks.map(({ block, id }, i) => (
              <Block key={i} block={block} id={id} />
            ))}
          </article>
        </div>

        <aside className={styles.cta} data-tone="onyx" aria-labelledby="post-cta-title" data-reveal="">
          <div className={styles.ctaText}>
            <Heading level="h2" id="post-cta-title" className={styles.ctaTitle}>
              {post.cta.title}
            </Heading>
            <p>{post.cta.text}</p>
          </div>
          <div className={styles.ctaActions}>
            <Button href={postQuoteHref(post)} variant="primary" size="lg" arrow>
              {post.cta.label}
            </Button>
            <Button href={post.related.href} variant="outline" tone="dark" size="lg">
              {post.related.label}
            </Button>
          </div>
        </aside>

        <section className={styles.more} aria-labelledby="more-title">
          <div className={styles.moreHead}>
            <Heading level="h2" id="more-title" className={styles.moreTitle}>
              Keep reading
            </Heading>
            <Link href={BLOG_PATH} className={styles.allLink}>
              All articles
            </Link>
          </div>
          <ul className={styles.moreGrid} data-reveal-stagger="">
            {more.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} headingAs="h3" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
