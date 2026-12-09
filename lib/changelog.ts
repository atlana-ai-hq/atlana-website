// Changelog data from GitHub (US-2). Pure parts are exported for tests; the
// fetching part takes fetch as an argument so tests never hit the network.

export type Project = "station" | "moons" | "constellations" | "basalto";

export const projects: Record<Project, { repo: string; name: string; source: "releases" | "releases-or-pulls" | "pulls" }> = {
  station: { repo: "atlana-ai-hq/atlana-station", name: "Station", source: "releases" },
  moons: { repo: "atlana-ai-hq/atlana-moons", name: "moons", source: "releases-or-pulls" },
  constellations: { repo: "atlana-ai-hq/constellations", name: "Constellations", source: "pulls" },
  basalto: { repo: "atlana-ai-hq/atlana-basalto", name: "Basalto", source: "releases" },
};

export const isProject = (p: string): p is Project => p in projects;

export type Entry = {
  project: Project;
  kind: "release" | "pr";
  title: string;
  label: string; // "v0.1.15" or "#33"
  date: string; // ISO
  url: string;
  body: string; // Markdown, rendered without raw HTML
};

type Release = { tag_name: string; name: string | null; body: string | null; html_url: string; published_at: string | null; draft: boolean };
type Pull = { number: number; title: string; body: string | null; html_url: string; merged_at: string | null };

const LIMIT = 30;

// Release notes from goreleaser list "* <sha>: title (@author)". The hash
// and handle add nothing on the site.
export function tidyReleaseBody(body: string): string {
  return body
    .replace(/^## Changelog\s*\n/m, "")
    .replace(/^(\s*[*-]\s+)[0-9a-f]{7,40}:\s+/gm, "$1")
    .replace(/\s+\(@[\w-]+\)\s*$/gm, "")
    .trim();
}

// PR bodies end with tool attribution lines; drop them.
export function tidyPullBody(body: string): string {
  return body.replace(/\n*🤖 Generated with \[Claude Code\][^\n]*\s*$/u, "").trim();
}

export function fromReleases(project: Project, list: Release[]): Entry[] {
  return list
    .filter((r) => !r.draft && r.published_at)
    .slice(0, LIMIT)
    .map((r) => ({
      project,
      kind: "release",
      title: r.name || r.tag_name,
      label: r.tag_name,
      date: r.published_at!,
      url: r.html_url,
      body: tidyReleaseBody(r.body ?? ""),
    }));
}

export function fromPulls(project: Project, list: Pull[]): Entry[] {
  return list
    .filter((p) => p.merged_at)
    .sort((a, b) => b.merged_at!.localeCompare(a.merged_at!))
    .slice(0, LIMIT)
    .map((p) => ({
      project,
      kind: "pr",
      title: p.title,
      label: `#${p.number}`,
      date: p.merged_at!,
      url: p.html_url,
      body: tidyPullBody(p.body ?? ""),
    }));
}

export class GitHubError extends Error {}

async function getJSON<T>(fetchFn: typeof fetch, url: string, token?: string): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "atlana-website" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetchFn(url, { headers });
  if (!res.ok) throw new GitHubError(`GitHub ${res.status} for ${new URL(url).pathname}`);
  return (await res.json()) as T;
}

// loadProject fetches one project's entries. It throws GitHubError when
// GitHub fails, so a cached page keeps its last good copy.
export async function loadProject(project: Project, fetchFn: typeof fetch = fetch, token?: string): Promise<Entry[]> {
  const { repo, source } = projects[project];
  const api = `https://api.github.com/repos/${repo}`;
  if (source !== "pulls") {
    const releases = fromReleases(project, await getJSON<Release[]>(fetchFn, `${api}/releases?per_page=${LIMIT}`, token));
    if (releases.length || source === "releases") return releases;
  }
  return fromPulls(project, await getJSON<Pull[]>(fetchFn, `${api}/pulls?state=closed&base=main&sort=updated&direction=desc&per_page=50`, token));
}

export function newestFirst(entries: Entry[]): Entry[] {
  return [...entries].sort((a, b) => b.date.localeCompare(a.date));
}
