import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DefloProjectPage from "../../components/deflo-project-page";
import { getProjectRecord, getProjectSlugs } from "@/lib/project-data";

type PageProps = {
  params: Promise<{ project_id: string }>;
};

export function generateStaticParams() {
  return getProjectSlugs().then((slugs) => slugs.map((slug) => ({ project_id: slug })));
}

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

export default async function ProjectPage({ params }: PageProps) {
  const { project_id } = await params;
  const project = await getProjectRecord(project_id);

  if (!project) {
    notFound();
  }

  return <DefloProjectPage project={project} />;
}
