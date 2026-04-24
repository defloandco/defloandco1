import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DefloProjectPage from "../../components/deflo/views/project-view";
import { getProjectRecord } from "@/lib/project-data";

type PageProps = {
  params: Promise<{ project_id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { project_id } = await params;
  const project = await getProjectRecord(project_id);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const title = `${project.title} | Deflo & Co`;
  const description = project.overviewParagraphs[0];
  const url = `/project/${project_id}`;
  const heroImages = project.hero?.src
    ? [{ url: project.hero.src, alt: project.hero.alt ?? project.title }]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: heroImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: heroImages ? heroImages.map((i) => i.url) : undefined,
    },
  };
}

/** Route entry for `/project/[slug]`. Fetches a single project from Sanity. */
export default async function ProjectPage({ params }: PageProps) {
  const { project_id } = await params;
  const project = await getProjectRecord(project_id);

  if (!project) {
    notFound();
  }

  return <DefloProjectPage project={project} />;
}
