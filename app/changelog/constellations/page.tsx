import type { Metadata } from "next";
import ProjectChangelog from "@/components/ProjectChangelog";

export const metadata: Metadata = { title: "Constellations changelog" };

export default function Page() {
  return <ProjectChangelog project="constellations" />;
}
