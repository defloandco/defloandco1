import type { Metadata } from "next";
import DefloBlogPage from "../components/deflo/views/blog-view";
import { getBlogPosts } from "@/lib/blog-data";

export const dynamic = "force-dynamic";

/** Metadata for the blog index route. */
export const metadata: Metadata = {
  title: "Blog | Deflo & Co",
  description: "Stories, insights, and inspiration from Deflo & Co.",
};

/**
 * Route entry for the blog listing page (`/blog`).
 * Loads blog posts and renders the blog view.
 */
export default async function BlogPage() {
  const posts = await getBlogPosts();
  return <DefloBlogPage posts={posts} />;
}
