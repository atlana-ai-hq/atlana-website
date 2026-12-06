import type { Metadata } from "next";
import Link from "next/link";
import Code from "@/components/Code";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Constellations",
  description: "Shared catalogues of atlana packs and moons: search and install by name, or start a private catalogue for your team.",
};

export default function ConstellationsPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Constellations · catalogues</p>
            <h1>Find, share and install by name.</h1>
            <p className="lead">
              A Constellations catalogue is a git repo that lists packs and moons. The public one is open to everyone;
              your team can start its own, private, from a template. Every entry is checked on every pull request.
            </p>
            <div className="actions">
              <a className="btn primary" href={links.constellations}>Public catalogue</a>
              <a className="btn" href={links.template}>Team template</a>
            </div>
          </div>
          <svg className="hero-art" viewBox="0 0 440 440" aria-hidden="true">
            <g stroke="var(--star)" strokeWidth="1.5" opacity="0.5" fill="none">
              <path d="M60 330 L150 200 L240 260 L330 110 L390 170" />
              <path d="M150 200 L180 90" />
            </g>
            <g fill="var(--star)">
              <circle cx="60" cy="330" r="6" /><circle cx="150" cy="200" r="9" /><circle cx="240" cy="260" r="6" />
              <circle cx="330" cy="110" r="10" /><circle cx="390" cy="170" r="5" /><circle cx="180" cy="90" r="5" />
            </g>
          </svg>
        </div>
      </section>

      <section aria-labelledby="find">
        <div className="wrap">
          <h2 id="find">Find and install</h2>
          <Code>{`atlana constellations search hello  # names, descriptions and tags
atlana install <pack-name> --dry-run  # packs: the plan shows the source first
moons add <moon-name>                 # moons: shows the source and commit, then asks`}</Code>
          <p className="muted">Entries are untrusted, so the plan names the repo and ref before anything is written, and a moon&apos;s scripts and MCP servers ask before they first run.</p>
        </div>
      </section>

      <section aria-labelledby="team">
        <div className="wrap">
          <p className="eyebrow">For your team</p>
          <h2 id="team">Start a catalogue</h2>
          <p className="lead">Keep your team&apos;s packs and moons in one catalogue. It can be private.</p>
          <ol className="steps">
            <li>
              <h3>Create it from the template</h3>
              <p>Open the <a href={links.template}>constellations-template</a> and choose <em>Use this template</em>. Every pull request runs <code>atlana constellations check</code>.</p>
            </li>
            <li>
              <h3>Protect main</h3>
              <p>Require the check and pull requests (repo admin, GitHub CLI):</p>
              <Code>{`gh api -X PUT repos/your-org/your-catalogue/branches/main/protection --input - <<'JSON'
{
  "required_status_checks": {"strict": true, "contexts": ["check"]},
  "enforce_admins": false,
  "required_pull_request_reviews": {"required_approving_review_count": 1, "dismiss_stale_reviews": true},
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_conversation_resolution": true,
  "required_linear_history": true
}
JSON`}</Code>
              <p className="muted">Use <code>&quot;required_approving_review_count&quot;: 0</code> while you are the only member: GitHub doesn&apos;t let you approve your own pull request.</p>
            </li>
            <li>
              <h3>Add entries</h3>
              <p>A pack goes in <code>packs/&lt;name&gt;/</code>. A moon is added with <Link href="/moons">moons</Link>:</p>
              <Code>{`moons publish <moon> --into your-catalogue --tags go,review --author you`}</Code>
              <p className="muted">Then open a pull request; the check runs before anything reaches <code>main</code>.</p>
            </li>
            <li>
              <h3>Install by name</h3>
              <Code>{`ATLANA_CONSTELLATIONS=github:your-org/your-catalogue atlana install <pack-name>`}</Code>
              <p className="muted">A private catalogue is read with your own git credentials. List several catalogues, comma-separated, to search your team&apos;s first.</p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
