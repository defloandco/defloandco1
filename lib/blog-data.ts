/** Image payload used by blog hero and gallery blocks. */
export type BlogImage = {
  src: string;
  alt: string;
};

/** Structured content section for a blog post body. */
export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

/** Canonical blog record shape consumed by UI views. */
export type BlogRecord = {
  slug: string;
  title: string;
  subtitle: string;
  hero: BlogImage;
  excerpt: string;
  contentSections: BlogSection[];
  gallery: BlogImage[];
  publishedDate: string;
  publishedLabel: string;
  category: string;
  author: string;
  isFeatured: boolean;
  previousSlug: string;
  previousLabel: string;
  nextSlug: string;
  nextLabel: string;
};

/** Static blog data — populate with real content. */
const posts: BlogRecord[] = [];

export function getBlogPosts(): BlogRecord[] {
  return posts;
}

export function getBlogPost(slug: string): BlogRecord | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getBlogSlugs(): string[] {
  return posts.map((p) => p.slug);
}
