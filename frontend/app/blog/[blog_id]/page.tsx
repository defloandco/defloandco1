import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DefloBlogPostPage from "../../components/deflo/views/blog-post-view";
import { getBlogPost, getBlogSlugs } from "@/lib/blog-data";

/** Dynamic params contract for the blog post route. */
type PageProps = {
  params: Promise<{ blog_id: string }>;
};

/** Generates static params for all known blog post slugs. */
export function generateStaticParams() {
  return getBlogSlugs().then((slugs) => slugs.map((slug) => ({ blog_id: slug })));
}

/** Generates per-post metadata for SEO and social previews. */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { blog_id } = await params;
  const post = await getBlogPost(blog_id);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Deflo & Co`,
    description: post.excerpt,
  };
}

/**
 * Route entry for a specific blog post (`/blog/[blog_id]`).
 * Resolves post data and renders a 404 page when the slug is unknown.
 */
export default async function BlogPostPage({ params }: PageProps) {
  const { blog_id } = await params;
  const post = await getBlogPost(blog_id);

  if (!post) {
    notFound();
  }

  return <DefloBlogPostPage post={post} />;
}
