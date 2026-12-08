import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Atlana: one format, every agent", template: "%s · Atlana" },
  description:
    "Atlana is a family of open tools for AI agents: Station installs skills, subagents, hooks and MCP servers into every agent; moons runs agents that work together; Constellations shares them.",
  openGraph: { type: "website", siteName: "Atlana", images: ["/brand/social.png"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{".hero-visual .hero-art{opacity:1!important}"}</style></noscript>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
