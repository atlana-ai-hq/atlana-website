import type { Metadata } from "next";
import ProjectChangelog from "@/components/ProjectChangelog";

export const metadata: Metadata = { title: "Station changelog" };

export default function Page() {
  return <ProjectChangelog project="station" />;
}
