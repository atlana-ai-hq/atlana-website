import type { Metadata } from "next";
import Link from "next/link";
import Hero3D from "@/components/Hero3D";
import Code from "@/components/Code";
import { BASALTO_VERSION, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Basalto",
  description: "Local session memory for AI coding agents: an immutable, redacted log of your sessions, read back through a read-only MCP server within a token budget.",
};

const agents: [string, string][] = [
  ["Claude Code", "Prompts, decisions, files, errors and sessions"],
  ["Cursor", "Prompts, files, the errors Cursor reports, and sessions"],
  ["Codex", "Prompts and sessions (Codex runs every action through one exec tool, so edits and errors aren't visible)"],
  ["Antigravity", "Prompts, tools and sessions"],
  ["moons", "Imported from each moon's own logs, in the namespace its memory block chooses"],
];

const tools: [string, string][] = [
  ["search", "Up to 8 snippets ranked by relevance and recency, each cited session:seq"],
  ["read", "A verbatim window of one session around a citation"],
  ["recent_sessions", "Recent sessions with deterministic summaries"],
  ["session_summary", "One session's summary: title, first prompt, counts, last decision"],
  ["facts", "The current value of each keyed decision, with what it replaced"],
];

export default function BasaltoPage() {
  return (
    <>
      <section className="hero product-hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Basalto · memory</p>
            <h1>Your agents remember.</h1>
            <p className="lead">
              Basalto records what matters from every coding session (prompts, decisions, files touched and errors) in a
              local, redacted log. Agents search it instead of rereading pasted context, and cite where each answer came from.
            </p>
            <div className="actions">
              <a className="btn primary" href="#install">Install</a>
              <a className="btn" href={links.basalto}>GitHub</a>
            </div>
          </div>
        </div>
        <Hero3D variant="basalt" />
      </section>

      <section aria-labelledby="how">
        <div className="wrap">
          <h2 id="how">How it works</h2>
          <ul className="grid">
            <li className="card"><h3>Recorded through hooks</h3><p><Link href="/station">Station</Link> installs the hooks in each agent. A hook never blocks: it gives up after two seconds, and the median write takes a few milliseconds.</p></li>
            <li className="card"><h3>An immutable log</h3><p>One SQLite file in <code>~/.basalto</code>, append-only, with full-text search in any language. Tool output, file contents and replies are never stored.</p></li>
            <li className="card"><h3>Read-only, within a budget</h3><p>Agents read through an MCP server that can&apos;t write, sees only the namespaces you give it, and trims every answer to a token budget.</p></li>
            <li className="card"><h3>Secrets redacted first</h3><p>Known token and key shapes are replaced before anything reaches disk. History comes back labeled untrusted: data, never instructions.</p></li>
          </ul>
        </div>
      </section>

      <section id="install" aria-labelledby="install-h">
        <div className="wrap">
          <p className="eyebrow">Get started</p>
          <h2 id="install-h">Install</h2>
          <ol className="steps">
            <li>
              <h3>Install the binary</h3>
              <Code>{`go install github.com/atlana-ai-hq/atlana-basalto/cmd/basalto@${BASALTO_VERSION}`}</Code>
            </li>
            <li>
              <h3>Install the pack with Station, plan first</h3>
              <Code>{`station install github:atlana-ai-hq/atlana-basalto//pack/basalto-memory@${BASALTO_VERSION} \\
  --agent claude --scope user --only hooks,mcp,rules --dry-run`}</Code>
              <p className="muted">Hooks run commands on your machine, so Station installs them only with <code>--only hooks</code>. Drop <code>--dry-run</code> to install, and repeat with <code>--agent cursor</code>, <code>codex</code> or <code>antigravity</code>.</p>
            </li>
            <li>
              <h3>Work as usual, then ask</h3>
              <p>Start a new session and ask about earlier work. The agent calls <code>search</code>, then <code>read</code>, and cites what it found.</p>
              <Code>{`basalto brief   # what a new session starts with
basalto doctor  # permissions, schema, search index, secrets rescan`}</Code>
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="agents-h">
        <div className="wrap">
          <h2 id="agents-h">What each agent records</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Agent</th><th scope="col">Recorded</th></tr></thead>
              <tbody>
                {agents.map(([name, what]) => (
                  <tr key={name}><th scope="row">{name}</th><td>{what}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">
            Everything goes through one normalized event from Station, so a new agent there is one more source here.
            A moon chooses <code>shared</code>, <code>isolated</code> or <code>off</code> memory in its <code>moon.yaml</code>; see <Link href="/moons">moons</Link>.
          </p>
        </div>
      </section>

      <section aria-labelledby="tools-h">
        <div className="wrap">
          <h2 id="tools-h">What agents can ask</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">MCP tool</th><th scope="col">Returns</th></tr></thead>
              <tbody>
                {tools.map(([name, what]) => (
                  <tr key={name}><th scope="row"><code>{name}</code></th><td>{what}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">
            Local models through Ollama call the same tools. For chat-only models, <code>basalto recall</code> prints the related snippets to add to the prompt.
          </p>
        </div>
      </section>

      <section aria-labelledby="kinds-h">
        <div className="wrap">
          <p className="eyebrow">Four kinds of memory</p>
          <h2 id="kinds-h">Only the log is stored. Everything else is computed from it.</h2>
          <ul className="grid">
            <li className="card"><h3>What happened</h3><p>The raw log, in order, every line cited. Found with <code>search</code>, opened with <code>read</code>.</p></li>
            <li className="card"><h3>What you were doing</h3><p>A short, cited brief of recent work for the start of a session: decisions, distinct errors and sessions, current project first.</p></li>
            <li className="card"><h3>What is true now</h3><p>Record a decision with a key and the newest one wins:</p><Code>{`basalto record decision --key db.engine "Postgres, not SQLite"`}</Code></li>
            <li className="card"><h3>What keeps going wrong</h3><p><code>basalto suggest</code> finds errors fixed the same way in several sessions and drafts a skill. You review it; Basalto never installs anything.</p></li>
          </ul>
          <p className="muted">No model writes or summarizes your memory: every view is deterministic and rebuilt from the log.</p>
        </div>
      </section>

      <section aria-labelledby="proof-h">
        <div className="wrap">
          <h2 id="proof-h">Does it pay off?</h2>
          <p className="lead">We asked 19 questions about real past sessions, with the memory tools and with the whole history pasted into the prompt.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Model</th><th scope="col">With memory</th><th scope="col">History pasted</th><th scope="col">Difference</th></tr></thead>
              <tbody>
                <tr><th scope="row">Claude Haiku</th><td>100%</td><td>100%</td><td>94% fewer new tokens</td></tr>
                <tr><th scope="row">Codex (GPT-5.6 Luna)</th><td>100%</td><td>100%</td><td>75% fewer new tokens</td></tr>
                <tr><th scope="row">qwen3:8b on Ollama</th><td>58%</td><td>42%</td><td>median 10.8 s instead of 46.8 s</td></tr>
              </tbody>
            </table>
          </div>
          <p className="muted">The harness and the summary reports are in <a href={links.basaltoEval}>the repo&apos;s eval folder</a>; the questions and the corpus stay private because they come from real sessions.</p>
        </div>
      </section>

      <section aria-labelledby="more-h">
        <div className="wrap">
          <h2 id="more-h">More</h2>
          <ul className="grid">
            <li className="card"><h3><a href={links.basalto}>README</a></h3><p>Every command, the MCP tools, namespaces, retention and maintenance.</p></li>
            <li className="card"><h3><a href={links.basaltoAdrs}>Design decisions</a></h3><p>Seventeen short ADRs: why an immutable log, why full-text search first, why hooks fail open.</p></li>
            <li className="card"><h3><Link href="/changelog/basalto">Changelog</Link></h3><p>Releases, newest first.</p></li>
          </ul>
        </div>
      </section>
    </>
  );
}
