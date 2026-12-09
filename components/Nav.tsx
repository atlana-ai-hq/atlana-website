"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { links } from "@/lib/site";

const items = [
  { href: "/station", label: "Station" },
  { href: "/moons", label: "Moons" },
  { href: "/constellations", label: "Constellations" },
  { href: "/basalto", label: "Basalto" },
  { href: "/changelog", label: "Changelog" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <nav className="wrap" aria-label="Main">
        <Link href="/" className="brand">
          <Image src="/brand/org.svg" alt="" width={45} height={31} />
          Atlana
        </Link>
        <ul>
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={path.startsWith(i.href) ? "page" : undefined}>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <a className="btn nav-cta" href={links.org}>GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
