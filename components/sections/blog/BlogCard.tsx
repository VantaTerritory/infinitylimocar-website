import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Heading from "@/components/ui/Heading";
import { formatPostDate, readingMinutes, type BlogPost } from "@/lib/content/blog";
import { cn } from "@/lib/utils/cn";
import styles from "./BlogCard.module.css";

/** Light post card: photo, category, title, date and reading time. */
export default function BlogCard({ post, headingAs = "h2" }: { post: BlogPost; headingAs?: "h2" | "h3" }) {
  return (
    <Link href={post.path} className={styles.card}>
      {post.image ? (
        <span className={styles.media}>
          <Image
            src={post.image.src}
            alt=""
            fill
            sizes="(min-width: 1100px) 420px, (min-width: 700px) 45vw, 90vw"
            className={cn(styles.img, post.image.bw && "bw")}
          />
        </span>
      ) : null}
      <span className={styles.body}>
        <span className={styles.category}>{post.category}</span>
        <Heading level="h3" as={headingAs} className={styles.title}>
          {post.title}
        </Heading>
        <span className={styles.foot}>
          <span className={styles.meta}>
            <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
            <span aria-hidden="true"> · </span>
            {readingMinutes(post)} min read
          </span>
          <span className={styles.go} aria-hidden="true">
            <ArrowIcon size={13} />
          </span>
        </span>
      </span>
    </Link>
  );
}
