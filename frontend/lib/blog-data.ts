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

/** API response shape from backend blog endpoints. */
type BackendBlogPayload = Omit<BlogRecord, "previousSlug" | "previousLabel" | "nextSlug" | "nextLabel"> & {
  previousSlug?: string;
  previousLabel?: string;
  nextSlug?: string;
  nextLabel?: string;
};

/** Backend API base URL for live content fetches. */
const backendApiBase = process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "") ?? "";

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

/** Returns blog posts from backend API only. */
export async function getBlogPosts(): Promise<BlogRecord[]> {
  if (!backendApiBase) {
    return [];
  }

  try {
    const response = await fetch(`${backendApiBase}/api/blog/`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as { posts: BackendBlogPayload[] };
    return payload.posts.map(fromBackend);
  } catch {
    return [];
  }
}

/** Returns a single blog post by slug from backend API only. */
export async function getBlogPost(slug: string): Promise<BlogRecord | undefined> {
  if (!backendApiBase) {
    return undefined;
  }

  try {
    const response = await fetch(`${backendApiBase}/api/blog/${slug}/`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return undefined;
    }

    const payload = (await response.json()) as BackendBlogPayload;
    return fromBackend(payload);
  } catch {
    return undefined;
  }
}

/** Returns all blog slugs from backend API only. */
export async function getBlogSlugs(): Promise<string[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => post.slug);
}
