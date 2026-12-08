import type { Metadata } from "next";
import Hero3D from "@/components/Hero3D";
import Link from "next/link";
import Code from "@/components/Code";
import { ATLANA_VERSION, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Atlana Station",
  description: "One format for skills, rules, subagents, hooks and MCP servers, installed into every agent with a plan first.",
  openGraph: { images: ["/brand/atlana-social.png"] },
};

const agents: [string, ...string[]][] = [
  ["Claude Code", "✓", "✓", "✓", "✓", "✓", "✓"],
  ["Cursor", "✓", "✓", "✓", "fallback", "✓", "✓"],
  ["Codex CLI", "✓", "✓", "✓", "fallback", "✓", "as skills"],
  ["Antigravity", "✓", "✓", "✓", "✓", "✓", "✓"],
  ["OpenCode", "✓", "✓", "✓", "✓", "✓", "✓"],
  ["Crush", "✓", "–", "–", "–", "–", "–"],
  ["Grok Bot", "export", "–", "–", "–", "–", "–"],
];

export default function AtlanaPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Atlana Station · Go CLI · {ATLANA_VERSION}</p>
            <h1>One format, every agent.</h1>
            <p className="lead">
              Write your skills, subagents, hooks and MCP servers once. Station installs them into Cursor, Claude Code,
              Codex, Antigravity, OpenCode and more, shows you the plan first, and knows exactly what to remove later.
            </p>
            <div className="actions">
              <a className="btn primary" href="#start">Get started</a>
              <a className="btn" href={links.atlana}>View on GitHub</a>
            </div>
          </div>
          <Hero3D variant="planet" />
        </div>
      </section>

      <section aria-labelledby="how">
        <div className="wrap">
          <h2 id="how">How it works</h2>
          <ol className="steps">
            <li>
              <h3>Write a pack</h3>
              <p>A folder with a small <code>atlana.yaml</code>. Skills use the <a href={links.agentSkills}>Agent Skills</a> standard, rules are plain Markdown, and MCP uses <code>mcp.json</code>. atlana only adds a portable format for subagents, hooks and commands.</p>
            </li>
            <li>
              <h3>See the plan</h3>
              <p>Each agent has an adapter that translates the pack into its own paths and formats. <code>--dry-run</code> lists every file and config entry before anything changes, including conflicts with files you already have.</p>
            </li>
            <li>
              <h3>Install, check, remove</h3>
              <p>Everything goes into an <code>atlana.lock</code> with a hash per file. <code>status</code> tells you what someone edited, and <code>uninstall</code> removes exactly what Station wrote and nothing else.</p>
            </li>
          </ol>
          <Code label="Example pack">{`# packs/hello/atlana.yaml
apiVersion: atlana/v1
kind: Pack
name: hello
version: 0.1.0
description: Example pack with one generic skill.
license: MIT
modules:
  skills: [conventional-commit-message]`}</Code>
        </div>
      </section>

      <section aria-labelledby="safe">
        <div className="wrap">
          <h2 id="safe">Safe by design</h2>
          <ul className="grid">
            <li className="card"><h3>Never overwrites your files</h3><p>A file that isn&apos;t in the lock with the same hash is a conflict, not a target. Station stops and tells you.</p></li>
            <li className="card"><h3>Merges configs</h3><p>MCP servers and hooks are merged into JSON and TOML configs. The rest of the file stays exactly as it was.</p></li>
            <li className="card"><h3>No secrets in packs</h3><p>MCP <code>env</code> and <code>headers</code> only accept <code>{"${VAR}"}</code>. A literal token fails <code>station validate</code>.</p></li>
            <li className="card"><h3>Hooks only when you ask</h3><p>Hooks run commands on your machine, so they install only with <code>--only hooks</code>, through one dispatcher that works the same in every agent.</p></li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="agents">
        <div className="wrap">
          <h2 id="agents">Supported agents</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Agent</th><th scope="col">Skills</th><th scope="col">Rules</th><th scope="col">Subagents</th><th scope="col">Hooks</th><th scope="col">MCP</th><th scope="col">Commands</th></tr></thead>
              <tbody>
                {agents.map(([name, ...cells]) => (
                  <tr key={name}><th scope="row">{name}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">&ldquo;fallback&rdquo; means the hook becomes a rule or is skipped, as the pack decides. Details per agent are in the <a href={links.atlanaAgents}>README</a>.</p>
        </div>
      </section>

      <section id="start" aria-labelledby="start-h">
        <div className="wrap">
          <p className="eyebrow">Get started</p>
          <h2 id="start-h">Five minutes to a pack in your agents</h2>
          <ol className="steps">
            <li>
              <h3>Install the CLI</h3>
              <p>With Go 1.24 or newer, on macOS, Linux or Windows:</p>
              <Code>{`go install github.com/atlana-ai-hq/atlana-station/cmd/station@latest`}</Code>
              <p className="muted">On Linux and Windows you can also use the <a href={`${links.atlanaReleases}/latest`}>release binaries</a>. On macOS, use <code>go install</code> for now: the release binary isn&apos;t signed by Apple yet.</p>
            </li>
            <li>
              <h3>See which agents you have</h3>
              <Code>{`station doctor`}</Code>
            </li>
            <li>
              <h3>Write a small pack</h3>
              <Code>{`# my-pack/atlana.yaml
apiVersion: atlana/v1
kind: Pack
name: my-pack
version: 0.1.0
description: My first pack.
license: MIT
modules:
  skills: [review-checklist]`}</Code>
              <Code>{`# my-pack/skills/review-checklist/SKILL.md
---
name: review-checklist
description: Use when reviewing a pull request, to go through a short checklist.
---
Check tests, error handling and naming before approving.`}</Code>
              <Code>{`station validate my-pack`}</Code>
            </li>
            <li>
              <h3>Look at the plan, then install</h3>
              <Code>{`station install my-pack --dry-run  # only shows what would change
station install my-pack            # shows the plan and asks before writing
station install my-pack --agent claude,cursor --scope project`}</Code>
              <p className="muted">Hooks run commands on your machine, so they are installed only when you ask: <code>--only hooks</code>.</p>
            </li>
            <li>
              <h3>Check, share and remove</h3>
              <Code>{`station status                # ok, edited or missing, per file
station install github:you/your-packs//my-pack@v0.1.0
station build my-pack --target claude-plugin
station uninstall my-pack     # removes exactly what Station wrote`}</Code>
              <p className="muted">Private repos work through your own <code>gh auth login</code> or SSH, with no token in any file.</p>
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="authoring">
        <div className="wrap">
          <p className="eyebrow">Authoring pack</p>
          <h2 id="authoring">Create from your agent</h2>
          <p className="lead">The authoring pack teaches any agent atlana supports to create moons, skills and packs the Atlana way, validated, and to save a copy on a branch in your own packs repo when you say yes.</p>
          <Code>{`station install github:atlana-ai-hq/atlana-station//packs/authoring@${ATLANA_VERSION}
station registry add my-packs github:you/packs --path ~/code/packs`}</Code>
          <p>Then ask your agent to &ldquo;create a moon&rdquo;, &ldquo;create a skill&rdquo; or &ldquo;create a pack&rdquo;. It never pushes: that stays your step.</p>
        </div>
      </section>

      <section aria-labelledby="moons-h">
        <div className="wrap">
          <h2 id="moons-h">Moons from Station</h2>
          <Code>{`station new moon reviewer --provider claude --purpose "Reviews pull requests." \\
  --task "Check tests, error handling and naming"
station moons  # runs the installed moons with the same arguments`}</Code>
          <p className="muted">Station creates, checks and shares moons; <Link href="/moons">moons</Link> runs them. They are separate programs, so your keys and the runtime stay out of Station.</p>
        </div>
      </section>

      <section aria-labelledby="mcp">
        <div className="wrap">
          <h2 id="mcp">Use Station from your agent</h2>
          <p><code>station mcp</code> is an MCP server over stdio. Its tools only read and plan: <code>doctor</code>, <code>validate</code>, <code>status</code>, <code>plan_install</code>, <code>plan_uninstall</code>, <code>registry_list</code> and <code>scan</code>. Applying a plan is always your step in the terminal.</p>
          <Code>{`station install github:atlana-ai-hq/atlana-station//packs/atlana-mcp@${ATLANA_VERSION} --only mcp`}</Code>
        </div>
      </section>

      <section aria-labelledby="guides">
        <div className="wrap">
          <h2 id="guides">Guides</h2>
          <ul className="grid">
            <li className="card"><h3><a href={links.atlanaAuthoring}>Write a pack</a></h3><p>Every module explained, how to test before publishing, and how to share a pack from a git repo.</p><p className="links"><a href={links.atlanaAuthoringPt} hrefLang="pt-BR">Português</a></p></li>
            <li className="card"><h3><a href={links.atlanaMigration}>Move what you already have</a></h3><p>Gather the skills, rules, subagents and MCP servers spread across <code>.claude/</code>, <code>.cursor/</code>, <code>.codex/</code> and Antigravity into one pack.</p><p className="links"><a href={links.atlanaMigrationPt} hrefLang="pt-BR">Português</a></p></li>
            <li className="card"><h3><a href={links.atlanaSpec}>The format</a></h3><p>The full atlana/v1 and moons/v1 spec. Every command is listed by <code>station help</code>.</p></li>
          </ul>
        </div>
      </section>
    </>
  );
}
