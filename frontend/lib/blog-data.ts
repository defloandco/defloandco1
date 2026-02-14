import seedPayload from "./blog-seed.json";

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

/** Minimal shape used for loading and normalizing local seed posts. */
type SeedPost = {
  slug: string;
  title: string;
  subtitle?: string;
  hero: BlogImage;
  excerpt?: string;
  contentSections?: BlogSection[];
  gallery?: BlogImage[];
  publishedDate?: string;
  category?: string;
  author?: string;
  isFeatured?: boolean;
  displayOrder?: number;
};

/** API response shape from backend blog endpoints. */
type BackendBlogPayload = Omit<BlogRecord, "previousSlug" | "previousLabel" | "nextSlug" | "nextLabel"> & {
  previousSlug?: string;
  previousLabel?: string;
  nextSlug?: string;
  nextLabel?: string;
};

/** Seed posts normalized and ordered by configured display order. */
const staticSeedPosts = (seedPayload.posts as SeedPost[])
  .slice()
  .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

/** Stable list of local blog slugs for static params generation. */
export const blogSlugs = staticSeedPosts.map((post) => post.slug);

/** Enriches posts with previous/next navigation metadata by list position. */
function withNeighbors(posts: BlogRecord[]): BlogRecord[] {
  return posts.map((post, index) => {
    const previous = index > 0 ? posts[index - 1] : undefined;
    const next = index < posts.length - 1 ? posts[index + 1] : undefined;

    return {
      ...post,
      previousSlug: previous?.slug ?? "",
      previousLabel: previous?.title ?? "",
      nextSlug: next?.slug ?? "",
      nextLabel: next?.title ?? "",
    };
  });
}

/** Converts a local seed post into the canonical blog record format. */
function fromSeed(post: SeedPost): BlogRecord {
  return {
    slug: post.slug,
    title: post.title,
    subtitle: post.subtitle ?? "",
    hero: post.hero,
    excerpt: post.excerpt ?? "",
    contentSections: post.contentSections ?? [],
    gallery: post.gallery ?? [],
    publishedDate: "",
    publishedLabel: post.publishedDate ?? "",
    category: post.category ?? "",
    author: post.author ?? "DeFlo & Co",
    isFeatured: Boolean(post.isFeatured),
    previousSlug: "",
    previousLabel: "",
    nextSlug: "",
    nextLabel: "",
  };
}

/** Converts backend payloads into the canonical blog record format. */
function fromBackend(payload: BackendBlogPayload): BlogRecord {
  return {
    slug: payload.slug,
    title: payload.title,
    subtitle: payload.subtitle,
    hero: payload.hero,
    excerpt: payload.excerpt,
    contentSections: payload.contentSections,
    gallery: payload.gallery,
    publishedDate: payload.publishedDate,
    publishedLabel: payload.publishedLabel,
    category: payload.category,
    author: payload.author,
    isFeatured: payload.isFeatured,
    previousSlug: payload.previousSlug ?? "",
    previousLabel: payload.previousLabel ?? "",
    nextSlug: payload.nextSlug ?? "",
    nextLabel: payload.nextLabel ?? "",
  };
}

/** In-memory static post cache used as fallback when backend API is unavailable. */
const staticPosts = withNeighbors(staticSeedPosts.map(fromSeed));
/** O(1) static lookup table for slug-to-post fallback resolution. */
const staticBySlug = Object.fromEntries(staticPosts.map((post) => [post.slug, post])) as Record<
  string,
  BlogRecord
>;

/** Optional backend API base URL for live content fetches. */
const backendApiBase = process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "");

/**
 * Returns blog posts from backend API when configured, otherwise local static seed data.
 * Backend responses are normalized and decorated with previous/next neighbors.
 */
export async function getBlogPosts(): Promise<BlogRecord[]> {
  if (backendApiBase) {
    try {
      const response = await fetch(`${backendApiBase}/api/blog/`, {
        next: { revalidate: 300 },
      });

      if (response.ok) {
        const payload = (await response.json()) as { posts: BackendBlogPayload[] };
        return withNeighbors(payload.posts.map(fromBackend));
      }
    } catch {
      // Fall back to static seed data.
    }
  }

  return staticPosts;
}

/**
 * Returns a single blog post by slug from backend API when configured,
 * otherwise falls back to the local static lookup table.
 */
export async function getBlogPost(slug: string): Promise<BlogRecord | undefined> {
  if (backendApiBase) {
    try {
      const response = await fetch(`${backendApiBase}/api/blog/${slug}/`, {
        next: { revalidate: 300 },
      });

      if (response.ok) {
        const payload = (await response.json()) as BackendBlogPayload;
        return fromBackend(payload);
      }
    } catch {
      // Fall back to static seed data.
    }
  }

  return staticBySlug[slug];
}

/** Returns all blog slugs from the resolved posts source. */
export async function getBlogSlugs(): Promise<string[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => post.slug);
}
