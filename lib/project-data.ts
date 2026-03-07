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

/** Static project data — populate with real content. */
const projects: ProjectRecord[] = [];

export function getProjectRecord(slug: string): ProjectRecord | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectList(): ProjectListItem[] {
  return projects.map(({ slug, title, subtitle, hero }) => ({
    slug,
    title,
    subtitle,
    hero,
  }));
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
