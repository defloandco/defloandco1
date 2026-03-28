import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DefloBlogPostPage from "../../components/deflo/views/blog-post-view";
import { getBlogPost } from "@/lib/blog-data";

type PageProps = {
  params: Promise<{ blog_id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { blog_id } = await params;
  const post = await getBlogPost(blog_id);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: `${post.title} | Deflo & Co`,
    description: post.excerpt,
  };
}

/** Route entry for `/blog/[slug]`. Fetches a single post from Sanity. */
export default async function BlogPostPage({ params }: PageProps) {
  const { blog_id } = await params;
  const post = await getBlogPost(blog_id);

  if (!post) {
    notFound();
  }

  return <DefloBlogPostPage post={post} />;
}
