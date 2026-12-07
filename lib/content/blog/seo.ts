import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/seo/pages";
import { BUSINESS_ID } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";
import type { BlogPost } from "./types";

/** Per-post metadata: Rank Math title/description kept from the live page. */
export function blogPostMetadata(post: BlogPost): Metadata {
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: post.path },
    openGraph: {
      type: "article",
      title: post.seoTitle,
      description: post.description,
      url: post.path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      section: post.category,
      images: post.image ? [{ url: post.image.src, alt: post.image.alt }] : [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [post.image ? post.image.src : SHARE_IMAGE.url],
    },
  };
}

export function blogPostingJsonLd(post: BlogPost) {
  const url = `${siteConfig.url}${post.path}`;
  const organization = { "@type": "Organization", "@id": BUSINESS_ID, name: siteConfig.name, url: siteConfig.url };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    articleSection: post.category,
    inLanguage: "en-US",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: post.image ? `${siteConfig.url}${post.image.src}` : undefined,
    author: organization,
    publisher: { ...organization, logo: { "@type": "ImageObject", url: `${siteConfig.url}/images/brand/logo-light.png` } },
  };
}
