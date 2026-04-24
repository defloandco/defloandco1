import type { Metadata } from "next";
import DefloOurTeamPage from "../components/deflo/views/our-team-view";

export const metadata: Metadata = {
  title: "Our Team - DeFlo & Co",
  description:
    "Meet the creative team behind DeFlo & Co - Sarah and Jeff DeFlorio, Los Angeles interior designers blending artistry with intention.",
  alternates: {
    canonical: "/our-team",
  },
  openGraph: {
    title: "Our Team - DeFlo & Co",
    description:
      "Meet the creative team behind DeFlo & Co - Sarah and Jeff DeFlorio, Los Angeles interior designers blending artistry with intention.",
    url: "/our-team",
  },
};

/** Route entry for `/our-team`. */
export default function OurTeamPage() {
  return <DefloOurTeamPage />;
}
