import Image from "next/image";
import Link from "next/link";
import Code from "@/components/Code";
import { ATLANA_VERSION, links } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Open source · Go · MIT</p>
            <h1>One planet for all your AI agents.</h1>
            <p className="lead">
              Write your skills, subagents, hooks and MCP servers once and install them into every agent.
              Run focused agents that work together. Share both with your team.
            </p>
            <div className="actions">
              <a className="btn primary" href="#start">Get started</a>
              <a className="btn" href={links.org}>View on GitHub</a>
            </div>
          </div>
          {/* The 3D scene replaces this still image (US-3). */}
          <Image className="hero-art" src="/brand/atlana.svg" alt="" width={440} height={440} priority />
        </div>
      </section>

      <section aria-labelledby="eco">
        <div className="wrap">
          <p className="eyebrow">The ecosystem</p>
          <h2 id="eco">One planet, its moons, and the constellations around them</h2>
          <p className="lead">Three projects that fit together. Start with atlana; add the others when you need them.</p>
          <ul className="grid">
            <li className="card">
              <Image className="icon" src="/brand/atlana.svg" alt="" width={56} height={56} />
              <h3><Link href="/atlana">atlana</Link></h3>
              <p>The planet. One format for skills, rules, subagents, hooks and MCP servers, installed into Claude Code, Cursor, Codex, Antigravity, OpenCode and more, with a plan first.</p>
            </li>
            <li className="card">
              <Image className="icon" src="/brand/moons.svg" alt="" width={56} height={56} />
              <h3><Link href="/moons">moons</Link></h3>
              <p>AI agents that orbit your project. Each has its own goals, skills and tools; they share context in channels and settle decisions in groups.</p>
            </li>
            <li className="card">
              <svg className="icon" viewBox="0 0 56 56" aria-hidden="true">
                <g stroke="var(--star)" strokeWidth="1.2" opacity="0.6"><path d="M8 40 L22 18 L34 30 L48 12" fill="none" /></g>
                <g fill="var(--star)"><circle cx="8" cy="40" r="2.6" /><circle cx="22" cy="18" r="3.2" /><circle cx="34" cy="30" r="2.4" /><circle cx="48" cy="12" r="3" /></g>
              </svg>
              <h3><Link href="/constellations">Constellations</Link></h3>
              <p>Shared catalogues of packs and moons. Search by name, install by name, or start a private catalogue for your team.</p>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="why">
        <div className="wrap">
          <h2 id="why">Every agent wants the same things in a different place</h2>
          <p className="lead">
            A skill lives in <code>.claude/skills</code>, <code>.cursor/skills</code> and <code>.agents/skills</code>.
            A subagent is Markdown in one agent and TOML in another. And when you ask one agent about the UI and
            another about the code, you become the message bus between them. Atlana fixes both.
          </p>
        </div>
      </section>

      <section id="start" aria-labelledby="start-h">
        <div className="wrap">
          <p className="eyebrow">Get started</p>
          <h2 id="start-h">From nothing to a pack in every agent</h2>
          <ol className="steps">
            <li>
              <h3>Install atlana</h3>
              <Code>{`go install github.com/atlana-ai-hq/atlana/cmd/atlana@latest
atlana doctor  # the agents it found and what each supports`}</Code>
            </li>
            <li>
              <h3>Install a pack, plan first</h3>
              <Code>{`atlana install github:atlana-ai-hq/atlana//packs/authoring@${ATLANA_VERSION} --dry-run
atlana install github:atlana-ai-hq/atlana//packs/authoring@${ATLANA_VERSION}`}</Code>
              <p className="muted">The authoring pack teaches your agent to create moons, skills and packs the atlana way.</p>
            </li>
            <li>
              <h3>Create a moon and run it</h3>
              <Code>{`atlana new moon reviewer --provider claude --purpose "Reviews pull requests." \\
  --task "Check tests, error handling and naming"
atlana moons  # opens moons, installed separately`}</Code>
              <p className="muted">
                Next: <Link href="/atlana">all of atlana</Link> · <Link href="/moons">set up moons</Link> ·{" "}
                <Link href="/constellations">share with your team</Link>
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
