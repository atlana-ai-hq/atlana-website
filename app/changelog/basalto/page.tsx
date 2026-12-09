import type { Metadata } from "next";
import ProjectChangelog from "@/components/ProjectChangelog";

export const metadata: Metadata = { title: "Basalto changelog" };

export default function Page() {
  return <ProjectChangelog project="basalto" />;
}
