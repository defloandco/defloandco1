import type { MetadataRoute } from "next";
import { getProjectList } from "@/lib/project-data";
import { getBlogPosts } from "@/lib/blog-data";

const BASE_URL = "https://defloandco.com";

/** Sitemap generation. Pulls project and blog slugs from Sanity. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjectList();
  const posts = await getBlogPosts();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/projects`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/our-team`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE_URL}/our-process`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE_URL}/project/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages, ...blogPages];
}
