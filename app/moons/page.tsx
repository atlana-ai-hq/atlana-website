import type { Metadata } from "next";
import Link from "next/link";
import Hero3D from "@/components/Hero3D";
import Code from "@/components/Code";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "moons",
  description: "AI agents with their own goals, skills and tools that share context in channels and settle decisions in groups, in your terminal.",
  openGraph: { images: ["/brand/moons-social.png"] },
};

const providers: [string, string, string, string][] = [
  ["Claude", "✓ claude", "✓ Anthropic", "✓ (CLI)"],
  ["Grok", "✓ grok", "✓ xAI", "chat only"],
  ["opencode", "✓ opencode", "–", "chat only"],
  ["Gemini", "✓ gemini", "✓ Gemini", "chat only"],
  ["OpenAI", "✓ codex", "✓ OpenAI", "chat only"],
  ["OpenRouter", "–", "✓ many vendors' models, one key", "chat only"],
  ["Local models", "–", "✓ any OpenAI-compatible server", "chat only"],
];

export default function MoonsPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">moons · Go · terminal UI</p>
            <h1>Your AI agents, working together.</h1>
            <p className="lead">
              Moons are AI agents with their own goals, skills, tools and context window. They share what they know
              in channels, settle a topic in a group, and leave you a decision summary. Use the CLI logins you
              already have (Claude, Grok, opencode, Gemini, Codex) or an API key.
            </p>
            <div className="actions">
              <a className="btn primary" href="#start">Get started</a>
              <a className="btn" href={links.moons}>View on GitHub</a>
            </div>
          </div>
          <Hero3D variant="moon" />
        </div>
      </section>

      <section aria-labelledby="why">
        <div className="wrap">
          <h2 id="why">One chat per agent doesn&apos;t scale</h2>
          <p className="lead">You ask Claude about the UI, then paste its answer into Grok, then paste Grok&apos;s reply back. Each agent forgets what the others said, and you are the message bus. Moons give each agent a role and let them talk to each other, while you watch and decide.</p>
        </div>
      </section>

      <section aria-labelledby="how">
        <div className="wrap">
          <h2 id="how">How it works</h2>
          <ol className="steps">
            <li><h3>Define your moons</h3><p>A folder with a <code>moon.yaml</code>: provider and model, backup models, a context window that compacts itself, goals, skills, allowed MCP tools, scripts that run first to save tokens, and a token budget.</p></li>
            <li><h3>Share in channels</h3><p>Long-lived channels like <code>#frontend</code> carry goals and context summaries. Every member gets the channel&apos;s rolling summary on its next turn, without the full history.</p></li>
            <li><h3>Decide in groups</h3><p><code>/group &quot;topic&quot; @moon-ui @moon-dev #frontend</code> opens a short discussion. Moons take turns until they resolve it or hit a limit, then a decision summary is posted to the channel.</p></li>
          </ol>
          <Code label="Example moon">{`# .moons/moons/moon-ui/moon.yaml
apiVersion: moons/v1
name: moon-ui
provider: claude
fallback:
  - provider: openrouter
    model: meta-llama/llama-3.3-70b-instruct:free
context:
  max_tokens: 60000
goals:
  purpose: Owns the UI quality of the app.
  tasks: [Review UI changes]
tools:
  mcp:
    - {server: station, command: station, args: [mcp], allow: [validate, status]}
channels: ["#frontend"]
budget:
  max_tokens_per_session: 300000`}</Code>
        </div>
      </section>

      <section aria-labelledby="safe">
        <div className="wrap">
          <h2 id="safe">Safe by design</h2>
          <ul className="grid">
            <li className="card"><h3>Your logins stay yours</h3><p>Moons drive the official CLIs you already logged in to. They never read, copy or refresh their credentials, and never show your account details.</p></li>
            <li className="card"><h3>API keys only in the keychain</h3><p>A key goes into the OS keychain, never into a file, an argument or a log. A wrong key fails a test call and nothing is stored.</p></li>
            <li className="card"><h3>Tools on an allowlist</h3><p>A moon gets only the MCP servers and tools its file lists. Built-in file and shell tools stay off.</p></li>
            <li className="card"><h3>Scripts you approved, budgets you set</h3><p>A script runs only after you approve it, and again after it changes. A moon at its token budget stops and asks you to raise it or end.</p></li>
          </ul>
        </div>
      </section>

      <section id="providers" aria-labelledby="providers-h">
        <div className="wrap">
          <h2 id="providers-h">Providers</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Provider</th><th scope="col">Subscription (official CLI)</th><th scope="col">API key</th><th scope="col">MCP tools</th></tr></thead>
              <tbody>
                {providers.map(([name, ...cells]) => (
                  <tr key={name}><th scope="row">{name}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">MCP tools work with the Claude CLI; every other provider is chat-only for now. Replies through the Codex CLI appear all at once, not word by word. One group can mix providers. Local models run on Ollama, LM Studio, llama.cpp or vLLM; a server that isn&apos;t on your machine is used only after you approve it.</p>
          <p><strong>Backup models:</strong> list them under <code>fallback:</code> in <code>moon.yaml</code> (or <code>moons new … --fallback claude</code>). When a model is out of credit, rate-limited or not answering, the moon tries the next one and says why. <code>moons usage --by model</code> shows what each one cost.</p>
        </div>
      </section>

      <section id="start" aria-labelledby="start-h">
        <div className="wrap">
          <p className="eyebrow">Get started</p>
          <h2 id="start-h">Two moons agreeing on a decision, in twenty minutes</h2>
          <ol className="steps">
            <li>
              <h3>Install moons</h3>
              <p>With Go 1.27 or newer, on macOS or Linux:</p>
              <Code>{`go install github.com/atlana-ai-hq/atlana-moons/cmd/moons@latest`}</Code>
            </li>
            <li>
              <h3>Connect two providers</h3>
              <Code>{`moons login                   # every provider, with its state
moons login --api-key xai     # optional: anthropic, xai, openai, gemini or openrouter; kept in the keychain`}</Code>
            </li>
            <li>
              <h3>Create and check your moons</h3>
              <Code>{`moons new                     # a short wizard
moons new moon-dev --provider grok --purpose "Implements what the team agrees on." \\
  --task "Turn decisions into small, tested changes"
moons validate                # every problem as file:field: message`}</Code>
              <p className="muted"><code>moons new -h</code> lists every flag. <Link href="/station">station new moon</Link> takes the same flags and writes the same file.</p>
            </li>
            <li>
              <h3>Open the TUI and start a group</h3>
              <Code>{`moons
/group "Tabs or one long scroll on mobile?" @moon-ui @moon-dev #frontend`}</Code>
              <p className="muted">When the group closes, read the decision summary in the group tab and in <code>#frontend</code>. With Station installed, <code>station moons</code> works too.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="share" aria-labelledby="share-h">
        <div className="wrap">
          <h2 id="share-h">Share and install moons</h2>
          <Code>{`moons search review           # Constellations, the shared catalogue
moons add <name>              # shows the source and commit, then asks
moons remove <moon>           # removes exactly what add installed
moons publish <moon> --into your-catalogue --tags go,review`}</Code>
          <p className="muted">Entries are untrusted: every script and MCP server asks for approval before it first runs. Start a team catalogue on the <Link href="/constellations">Constellations</Link> page.</p>
        </div>
      </section>

      <section aria-labelledby="server">
        <div className="wrap">
          <h2 id="server">Run on a server</h2>
          <p className="lead">Keep your moons running on a machine at home or a VPS, and open the TUI from anywhere over ssh.</p>
          <Code>{`moons serve                   # on the server, in the project folder
moons attach you@server       # on your laptop: the same TUI, over ssh
moons usage --since 7d --by moon`}</Code>
        </div>
      </section>

      <section aria-labelledby="guides">
        <div className="wrap">
          <h2 id="guides">Guides</h2>
          <ul className="grid">
            <li className="card"><h3><a href={links.moonsGettingStarted}>Getting started</a></h3><p>From connecting two providers to your first decision summary, step by step.</p><p className="links"><a href={links.moonsGettingStartedPt} hrefLang="pt-BR">Português</a></p></li>
            <li className="card"><h3><a href={links.moonsManualTest}>Test every feature</a></h3><p>A thirty-minute checklist of login, moons, scripts, tools, budgets, channels, groups and decisions.</p></li>
          </ul>
        </div>
      </section>
    </>
  );
}
