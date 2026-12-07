import BlogIndex from "@/components/sections/blog/BlogIndex";
import { pageMetadata } from "@/lib/seo/pages";

export const metadata = pageMetadata("/blog");

export default function Page() {
  return <BlogIndex />;
}
