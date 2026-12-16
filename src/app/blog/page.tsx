import type { Metadata } from "next";
import { BlogPageView } from "@/components/blog/BlogPageView";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "SAP Career Blog",
  description:
    "SAP career guides, module comparisons and training tips from ASAP Academy's SAP consultants.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return <BlogPageView posts={posts} />;
}
