import type { Metadata } from "next";
import DefloBlogPage from "../components/deflo/views/blog-view";
import { getBlogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog | Deflo & Co",
  description: "Stories, insights, and inspiration from Deflo & Co.",
};

export default function BlogPage() {
  const posts = getBlogPosts();
  return <DefloBlogPage posts={posts} />;
}
