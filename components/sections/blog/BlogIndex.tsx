import { BLOG_POSTS } from "@/lib/content/blog";
import BlogCard from "./BlogCard";
import BlogHeader from "./BlogHeader";
import styles from "./BlogIndex.module.css";

/** /blog/: title band and every post as a light card, newest first. */
export default function BlogIndex() {
  return (
    <main>
      <BlogHeader
        kicker="Blog"
        title="Guides for booking a chauffeur in Washington DC"
        lead="Airport timing, corporate travel, weddings, special events and what a limo really costs: practical notes from our dispatch in Springfield, VA."
      />
      <div className={`container ${styles.page}`}>
        <ul className={styles.grid} aria-label="Articles" data-reveal-stagger="">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
