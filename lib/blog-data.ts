/**
 * Blog data layer.
 *
 * Fetches blog content from Sanity via GROQ and returns typed records
 * matching the shapes consumed by blog views. Previous/next navigation
 * and formatted date labels are computed from the ordered query results.
 */

import { client } from "@/sanity/lib/client";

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

// ── GROQ Queries ──────────────────────────────────────────

const ALL_POSTS_QUERY = `*[_type == "blogPost"] | order(publishedDate asc) {
  "slug": slug.current,
  title,
  subtitle,
  hero { "src": asset->url, alt },
  excerpt,
  contentSections[] { heading, paragraphs },
  gallery[] { "src": asset->url, alt },
  publishedDate,
  category,
  author,
  isFeatured
}`;

// ── Helpers ───────────────────────────────────────────────

/** Format an ISO date string as "Month Day, Year" (e.g., "January 15, 2025"). */
function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

type RawPost = Omit<BlogRecord, "publishedLabel" | "previousSlug" | "previousLabel" | "nextSlug" | "nextLabel">;

/** Attach prev/next navigation and formatted date labels to an ordered post array. */
function attachNavigation(posts: RawPost[]): BlogRecord[] {
  return posts.map((post, index) => {
    const prev = index > 0 ? posts[index - 1] : null;
    const next = index < posts.length - 1 ? posts[index + 1] : null;

    return {
      ...post,
      publishedLabel: formatDate(post.publishedDate),
      previousSlug: prev?.slug ?? "",
      previousLabel: prev?.title ?? "",
      nextSlug: next?.slug ?? "",
      nextLabel: next?.title ?? "",
    };
  });
}

// ── Data Functions ────────────────────────────────────────

/** Fetch all blog posts ordered by publish date, with navigation attached. */
export async function getBlogPosts(): Promise<BlogRecord[]> {
  const posts = await client.fetch<RawPost[]>(ALL_POSTS_QUERY);
  return attachNavigation(posts);
}

/** Fetch a single blog post by slug, with navigation attached. */
export async function getBlogPost(slug: string): Promise<BlogRecord | undefined> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug);
}

/** Fetch all blog post slugs (for static generation). */
export async function getBlogSlugs(): Promise<string[]> {
  return client.fetch<string[]>(`*[_type == "blogPost"].slug.current`);
}
