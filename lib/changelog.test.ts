import { describe, expect, it } from "vitest";
import releases from "./__fixtures__/releases.json";
import pulls from "./__fixtures__/pulls.json";
import { fromPulls, fromReleases, GitHubError, loadProject, newestFirst, tidyPullBody, tidyReleaseBody } from "./changelog";

type Call = { url: string; auth?: string };
function fakeFetch(routes: Record<string, { status?: number; body: unknown }>, calls: Call[] = []): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, auth: (init?.headers as Record<string, string>)?.Authorization });
    const key = Object.keys(routes).find((k) => url.includes(k));
    if (!key) throw new Error(`unexpected ${url}`);
    const r = routes[key];
    return new Response(JSON.stringify(r.body), { status: r.status ?? 200 });
  }) as typeof fetch;
}

describe("normalizing", () => {
  it("turns recorded releases into entries without hashes or handles", () => {
    const e = fromReleases("station", releases);
    expect(e[0]).toMatchObject({ kind: "release", label: "v0.1.15", project: "station" });
    expect(e[0].body).toBe("* US-4: authoring pack and registry add --path (#8)");
  });

  it("skips drafts", () => {
    expect(fromReleases("station", [{ ...releases[0], draft: true }])).toEqual([]);
  });

  it("keeps merged pull requests only, newest first", () => {
    const list = [
      ...pulls,
      { number: 999, title: "closed, not merged", body: null, html_url: "https://x", merged_at: null },
    ];
    const e = fromPulls("moons", list);
    expect(e.some((x) => x.label === "#999")).toBe(false);
    expect(e.map((x) => x.date)).toEqual([...e.map((x) => x.date)].sort().reverse());
    expect(e[0].body).not.toContain("Generated with");
  });

  it("tidies bodies", () => {
    expect(tidyReleaseBody("## Changelog\n* 0123456789abcdef0123456789abcdef01234567: feat: x (#1) (@someone)\n")).toBe("* feat: x (#1)");
    expect(tidyPullBody("Body\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)")).toBe("Body");
  });

  it("sorts across projects", () => {
    const e = newestFirst([...fromReleases("station", releases), ...fromPulls("moons", pulls)]);
    expect(e[0].date >= e[e.length - 1].date).toBe(true);
  });
});

describe("loadProject", () => {
  it("uses releases for atlana and sends the token when given", async () => {
    const calls: Call[] = [];
    const e = await loadProject("station", fakeFetch({ "/releases": { body: releases } }, calls), "tok");
    expect(e).toHaveLength(2);
    expect(calls[0].auth).toBe("Bearer tok");
  });

  it("works without a token", async () => {
    const calls: Call[] = [];
    await loadProject("station", fakeFetch({ "/releases": { body: [] } }, calls));
    expect(calls[0].auth).toBeUndefined();
  });

  it("falls back to merged PRs for moons until it has releases", async () => {
    const e = await loadProject("moons", fakeFetch({ "/releases": { body: [] }, "/pulls": { body: pulls } }));
    expect(e[0].kind).toBe("pr");
  });

  it("uses PRs for constellations", async () => {
    const calls: Call[] = [];
    await loadProject("constellations", fakeFetch({ "/pulls": { body: [] } }, calls));
    expect(calls.map((c) => c.url).some((u) => u.includes("/releases"))).toBe(false);
  });

  it("throws GitHubError on a rate limit", async () => {
    await expect(loadProject("station", fakeFetch({ "/releases": { status: 403, body: { message: "rate limited" } } }))).rejects.toBeInstanceOf(GitHubError);
  });
});
