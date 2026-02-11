import seedPayload from "./blog-seed.json";

export type BlogImage = {
  src: string;
  alt: string;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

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

type BackendBlogPayload = Omit<BlogRecord, "previousSlug" | "previousLabel" | "nextSlug" | "nextLabel"> & {
  previousSlug?: string;
  previousLabel?: string;
  nextSlug?: string;
  nextLabel?: string;
};

const staticSeedPosts = (seedPayload.posts as SeedPost[])
  .slice()
  .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

export const blogSlugs = staticSeedPosts.map((post) => post.slug);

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

const staticPosts = withNeighbors(staticSeedPosts.map(fromSeed));
const staticBySlug = Object.fromEntries(staticPosts.map((post) => [post.slug, post])) as Record<
  string,
  BlogRecord
>;

const backendApiBase = process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "");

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

export async function getBlogSlugs(): Promise<string[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => post.slug);
}
