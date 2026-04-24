import type { Metadata } from "next";
import DefloBlogPage from "../components/deflo/views/blog-view";
import { getBlogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog | Deflo & Co",
  description: "Stories, insights, and inspiration from Deflo & Co.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Deflo & Co",
    description: "Stories, insights, and inspiration from Deflo & Co.",
    url: "/blog",
  },
};

/** Route entry for `/blog`. */
export default async function BlogPage() {
  const posts = await getBlogPosts();
  return <DefloBlogPage posts={posts} />;
}
