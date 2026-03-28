import type { Metadata } from "next";
import DefloOurProcessPage from "../components/deflo/views/our-process-view";

export const metadata: Metadata = {
  title: "Our Process — DeFlo & Co",
  description:
    "From discovery to completion — how DeFlo & Co transforms your vision into a timeless interior through a refined six-step design process.",
};

/** Route entry for `/our-process`. */
export default function OurProcessPage() {
  return <DefloOurProcessPage />;
}
