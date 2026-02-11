import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DefloBlogPostPage from "../../components/deflo-blog-post-page";
import { getBlogPost, getBlogSlugs } from "@/lib/blog-data";

type PageProps = {
  params: Promise<{ blog_id: string }>;
};

export function generateStaticParams() {
  return getBlogSlugs().then((slugs) => slugs.map((slug) => ({ blog_id: slug })));
}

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

export default async function BlogPostPage({ params }: PageProps) {
  const { blog_id } = await params;
  const post = await getBlogPost(blog_id);

  if (!post) {
    notFound();
  }

  return <DefloBlogPostPage post={post} />;
}
