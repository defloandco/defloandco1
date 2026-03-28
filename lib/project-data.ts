/**
 * Project data layer.
 *
 * Fetches project content from Sanity via GROQ and returns typed records
 * matching the shapes consumed by project views. Previous/next navigation
 * is computed from the ordered query results.
 */

import { client } from "@/sanity/lib/client";

/** Key/value detail rows used in project sidebars. */
export type ProjectDetail = {
  label: string;
  value: string;
};

/** Image payload used for project hero and gallery media. */
export type ProjectImage = {
  src: string;
  alt: string;
};

/** Canonical project record shape consumed by UI views. */
export type ProjectRecord = {
  slug: string;
  title: string;
  subtitle: string;
  hero: ProjectImage;
  overviewTitle: string;
  overviewParagraphs: string[];
  details: ProjectDetail[];
  gallery: ProjectImage[];
  philosophyTitle: string;
  philosophyQuote: string;
  philosophyAttribution: string;
  previousSlug: string;
  previousLabel: string;
  nextSlug: string;
  nextLabel: string;
};

/** Summary shape returned by the projects list. */
export type ProjectListItem = {
  slug: string;
  title: string;
  subtitle: string;
  hero: ProjectImage;
};

// ── GROQ Queries ──────────────────────────────────────────

const PROJECT_LIST_QUERY = `*[_type == "project"] | order(order asc) {
  "slug": slug.current,
  title,
  subtitle,
  hero { "src": asset->url, alt }
}`;

const ALL_PROJECTS_QUERY = `*[_type == "project"] | order(order asc) {
  "slug": slug.current,
  title,
  subtitle,
  hero { "src": asset->url, alt },
  overviewTitle,
  overviewParagraphs,
  details[] { label, value },
  gallery[] { "src": asset->url, alt },
  philosophyTitle,
  philosophyQuote,
  philosophyAttribution
}`;

// ── Data Functions ────────────────────────────────────────

/** Fetch a single project by slug, with circular prev/next navigation attached. */
export async function getProjectRecord(slug: string): Promise<ProjectRecord | undefined> {
  const projects = await client.fetch<Omit<ProjectRecord, "previousSlug" | "previousLabel" | "nextSlug" | "nextLabel">[]>(ALL_PROJECTS_QUERY);

  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return undefined;

  const prev = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];

  return {
    ...projects[index],
    previousSlug: prev.slug,
    previousLabel: prev.title,
    nextSlug: next.slug,
    nextLabel: next.title,
  };
}

/** Fetch summary list of all projects, ordered by display order. */
export async function getProjectList(): Promise<ProjectListItem[]> {
  return client.fetch<ProjectListItem[]>(PROJECT_LIST_QUERY);
}

/** Fetch all project slugs (for static generation). */
export async function getProjectSlugs(): Promise<string[]> {
  return client.fetch<string[]>(`*[_type == "project"].slug.current`);
}
