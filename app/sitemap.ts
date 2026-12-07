import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/content/blog";
import { SITE_PAGES, pageUrl } from "@/lib/seo/pages";
import { siteConfig } from "@/lib/site-config";

/** Only final, indexable, self-canonical URLs: the page registry plus the
 *  blog posts migrated from WordPress (same root URLs). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = SITE_PAGES.filter((p) => p.inSitemap !== false && !p.noindex).map((p) => ({
    url: pageUrl(p),
    changeFrequency: "monthly",
    priority: p.path === "/" ? 1 : p.group === "core" ? 0.9 : 0.7,
  }));
  const posts: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteConfig.url}${post.path}`,
    lastModified: post.dateModified,
    changeFrequency: "yearly",
    priority: 0.5,
  }));
  return [...pages, ...posts];
}
