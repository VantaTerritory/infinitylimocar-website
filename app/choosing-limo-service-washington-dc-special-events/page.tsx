import BlogPost from "@/components/sections/blog/BlogPost";
import { getPost } from "@/lib/content/blog";
import { blogPostMetadata } from "@/lib/content/blog/seo";

// WordPress post kept at its root URL (static folder: wins over app/[destination]).
const post = getPost("choosing-limo-service-washington-dc-special-events");

export const metadata = blogPostMetadata(post);

export default function Page() {
  return <BlogPost post={post} />;
}
