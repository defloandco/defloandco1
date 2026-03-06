export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getProjectList } from "@/lib/project-data";
import DefloProjectsPage from "@/app/components/deflo/views/projects-view";

export const metadata: Metadata = {
  title: "Projects — DeFlo & Co",
  description: "Explore our portfolio of residential and commercial interior design projects.",
};

export default async function ProjectsPage() {
  const projects = await getProjectList();
  return <DefloProjectsPage projects={projects} />;
}
