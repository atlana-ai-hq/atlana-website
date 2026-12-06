import { cacheLife } from "next/cache";
import { loadProject, type Entry, type Project } from "./changelog";

// getChangelog is cached for 6 hours. When GitHub fails during a
// revalidation it throws, and Next.js keeps serving the last good copy.
export async function getChangelog(project: Project): Promise<Entry[]> {
  "use cache";
  cacheLife({ revalidate: 21600, expire: 60 * 60 * 24 * 30 });
  return loadProject(project, fetch, process.env.GITHUB_TOKEN || undefined);
}

// tryChangelog turns a failure into null, for the "unavailable" state.
export async function tryChangelog(project: Project): Promise<Entry[] | null> {
  try {
    return await getChangelog(project);
  } catch {
    return null;
  }
}
