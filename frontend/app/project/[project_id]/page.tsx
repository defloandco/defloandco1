import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DefloProjectPage from "../../components/deflo/views/project-view";
import { getProjectRecord, getProjectSlugs } from "@/lib/project-data";

/** Dynamic params contract for the project detail route. */
type PageProps = {
  params: Promise<{ project_id: string }>;
};

/** Generates static params for all known project slugs. */
export function generateStaticParams() {
  return getProjectSlugs().then((slugs) => slugs.map((slug) => ({ project_id: slug })));
}

/** Generates per-project metadata for SEO and social previews. */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { project_id } = await params;
  const project = await getProjectRecord(project_id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Deflo & Co`,
    description: project.overviewParagraphs[0],
  };
}

/**
 * Route entry for a specific project (`/project/[project_id]`).
 * Resolves project data and renders a 404 page when the slug is unknown.
 */
export default async function ProjectPage({ params }: PageProps) {
  const { project_id } = await params;
  const project = await getProjectRecord(project_id);

  if (!project) {
    notFound();
  }

  return <DefloProjectPage project={project} />;
}
