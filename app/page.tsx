import Image from "next/image";
import Link from "next/link";
import Code from "@/components/Code";
import { ATLANA_VERSION } from "@/lib/site";

const products = [
  { href: "/station", icon: "station", name: "Station", description: "Install one pack across your agents." },
  { href: "/moons", icon: "moons", name: "moons", description: "Run agents that share context." },
  { href: "/constellations", icon: "constellations", name: "Constellations", description: "Find and share packs and moons." },
  { href: "/basalto", icon: "basalto", name: "Basalto", description: "Give your agents memory of past sessions." },
];

export default function Home() {
  return (
    <>
      <section className="hero home-hero" aria-labelledby="home-title">
        <div className="wrap">
          <Image
            className="home-hero-art"
            src="/brand/stellar-hero.webp"
            alt=""
            width={1100}
            height={1100}
            unoptimized
            preload
          />
          <div className="hero-content">
            <p className="eyebrow">Open-source tools for AI agents</p>
            <h1 id="home-title">One station.<br />Every agent.</h1>
            <p className="lead">
              Install the same skills and tools across your AI agents, run them together, and share your setup with your team.
            </p>
            <div className="actions">
              <a className="btn primary" href="#start">Get started <span aria-hidden="true">↗</span></a>
              <a className="btn" href="#ecosystem">Explore the tools <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="ecosystem" aria-label="Atlana ecosystem">
        <div className="wrap">
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.href}>
                <Link className="product-link" href={product.href}>
                  <span className="product-icon">
                    <Image src={`/brand/${product.icon}.svg`} alt="" width={32} height={32} />
                  </span>
                  <span>
                    <strong>{product.name}</strong>
                    <span className="product-description">{product.description}</span>
                  </span>
                  <span className="product-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-overview" aria-labelledby="why">
        <div className="wrap">
          <Image
            className="overview-art"
            src="/brand/agent-modules.webp"
            alt=""
            width={1200}
            height={676}
            unoptimized
          />
          <div>
            <p className="eyebrow">The ecosystem</p>
            <h2 id="why">One setup that travels with you.</h2>
            <p className="lead">
              Claude Code, Cursor and Codex each store skills and subagents differently. Station translates your pack for each agent and previews what will change before it installs anything.
            </p>
            <Link href="/station" className="text-link">How Station works <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section id="start" aria-labelledby="start-h">
        <div className="wrap">
          <p className="eyebrow">Get started</p>
          <h2 id="start-h">From nothing to a pack in every agent</h2>
          <ol className="steps">
            <li>
              <h3>Install Station</h3>
              <Code>{`go install github.com/atlana-ai-hq/atlana-station/cmd/station@latest
station doctor  # the agents it found and what each supports`}</Code>
            </li>
            <li>
              <h3>Install a pack, plan first</h3>
              <Code>{`station install github:atlana-ai-hq/atlana-station//packs/authoring@${ATLANA_VERSION} --dry-run
station install github:atlana-ai-hq/atlana-station//packs/authoring@${ATLANA_VERSION}`}</Code>
              <p className="muted">The authoring pack teaches your agent to create moons, skills and packs the Atlana way.</p>
            </li>
            <li>
              <h3>Create a moon and run it</h3>
              <Code>{`station new moon reviewer --provider claude --purpose "Reviews pull requests." \\
  --task "Check tests, error handling and naming"
station moons  # opens moons, installed separately`}</Code>
              <p className="muted">
                Next: <Link href="/station">all of Station</Link> · <Link href="/moons">set up moons</Link> ·{" "}
                <Link href="/constellations">share with your team</Link>
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
