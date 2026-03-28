import DefloLandingView from "./components/deflo/views/landing-view";
import { getProjectList } from "@/lib/project-data";

/** Route entry for the homepage (`/`). */
export default async function Home() {
  const projects = await getProjectList();
  return <DefloLandingView projects={projects} />;
}
