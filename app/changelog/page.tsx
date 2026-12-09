import type { Metadata } from "next";
import Link from "next/link";
import ChangelogList from "@/components/ChangelogList";
import { newestFirst, projects, type Entry, type Project } from "@/lib/changelog";
import { tryChangelog } from "@/lib/github";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in Station, moons, Constellations and Basalto, from their GitHub releases and merged pull requests.",
};

export default async function ChangelogPage() {
  const names = Object.keys(projects) as Project[];
  const results = await Promise.all(names.map(tryChangelog));
  const missing = names.filter((_, i) => results[i] === null);
  const entries = newestFirst(results.flatMap((r) => r ?? [] as Entry[])).slice(0, 40);
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">Changelog</p>
        <h1>What changed</h1>
        <p className="lead">
          Newest first, across the ecosystem. Per project: {names.map((p, i) => (
            <span key={p}>{i > 0 && " · "}<Link href={`/changelog/${p}`}>{projects[p].name}</Link></span>
          ))}
        </p>
        {missing.length > 0 && (
          <p role="status" className="muted">Changelog unavailable for {missing.map((p) => projects[p].name).join(", ")} right now.</p>
        )}
        <ChangelogList entries={entries} showProject />
      </div>
    </section>
  );
}
