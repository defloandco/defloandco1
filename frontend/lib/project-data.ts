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

/** Backend API response shape for individual project payloads. */
type BackendProjectPayload = {
  slug: string;
  title: string;
  subtitle: string;
  hero: {
    src: string;
    alt: string;
  };
  overviewTitle: string;
  overviewParagraphs: string[];
  details: ProjectDetail[];
  gallery: Array<ProjectImage & { isFullWidth?: boolean }>;
  philosophyTitle: string;
  philosophyQuote: string;
  philosophyAttribution: string;
  previousSlug: string;
  previousLabel: string;
  nextSlug: string;
  nextLabel: string;
};

/** Backend API base URL for live project fetches. */
const backendApiBase = process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "") ?? "";

/** Converts backend payloads into the canonical project record format. */
function asProjectRecord(payload: BackendProjectPayload): ProjectRecord {
  return {
    slug: payload.slug,
    title: payload.title,
    subtitle: payload.subtitle,
    hero: payload.hero,
    overviewTitle: payload.overviewTitle,
    overviewParagraphs: payload.overviewParagraphs,
    details: payload.details,
    gallery: payload.gallery.map((image) => ({ src: image.src, alt: image.alt })),
    philosophyTitle: payload.philosophyTitle,
    philosophyQuote: payload.philosophyQuote,
    philosophyAttribution: payload.philosophyAttribution,
    previousSlug: payload.previousSlug,
    previousLabel: payload.previousLabel,
    nextSlug: payload.nextSlug,
    nextLabel: payload.nextLabel,
  };
}

/** Returns a project by slug from backend API only. */
export async function getProjectRecord(slug: string): Promise<ProjectRecord | undefined> {
  if (!backendApiBase) {
    return undefined;
  }

  try {
    const response = await fetch(`${backendApiBase}/api/projects/${slug}/`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return undefined;
    }

    const payload = (await response.json()) as BackendProjectPayload;
    return asProjectRecord(payload);
  } catch {
    return undefined;
  }
}

/** Summary shape returned by the projects list API. */
export type ProjectListItem = {
  slug: string;
  title: string;
  subtitle: string;
  hero: ProjectImage;
};

/** Returns all published projects for listing. */
export async function getProjectList(): Promise<ProjectListItem[]> {
  if (!backendApiBase) {
    return [];
  }

  try {
    const response = await fetch(`${backendApiBase}/api/projects/`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as { projects: ProjectListItem[] };
    return payload.projects;
  } catch {
    return [];
  }
}

/** Returns available project slugs from backend API only. */
export async function getProjectSlugs(): Promise<string[]> {
  const projects = await getProjectList();
  return projects.map((p) => p.slug).filter(Boolean);
}
