import Link from "next/link";
import ChangelogList from "./ChangelogList";
import { projects, type Project } from "@/lib/changelog";
import { tryChangelog } from "@/lib/github";

export default async function ProjectChangelog({ project }: { project: Project }) {
  const { name, repo, source } = projects[project];
  const entries = await tryChangelog(project);
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow"><Link href="/changelog">Changelog</Link></p>
        <h1>{name}</h1>
        <p className="lead">
          From {source === "pulls" ? "merged pull requests" : source === "releases" ? "GitHub releases" : "GitHub releases, or merged pull requests until the first release"} in{" "}
          <a href={`https://github.com/${repo}`}>{repo}</a>.
        </p>
        {entries === null
          ? <p role="status" className="muted">Changelog unavailable right now. See <a href={`https://github.com/${repo}`}>{repo}</a> on GitHub.</p>
          : <ChangelogList entries={entries} />}
      </div>
    </section>
  );
}
