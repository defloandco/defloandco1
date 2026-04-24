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

  const title = `${post.title} | Deflo & Co`;
  const description = post.excerpt;
  const url = `/blog/${blog_id}`;
  const heroImages = post.hero?.src
    ? [{ url: post.hero.src, alt: post.hero.alt ?? post.title }]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: heroImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: heroImages ? heroImages.map((i) => i.url) : undefined,
    },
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
