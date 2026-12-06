"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { links } from "@/lib/site";

const items = [
  { href: "/atlana", label: "atlana" },
  { href: "/moons", label: "moons" },
  { href: "/constellations", label: "Constellations" },
  { href: "/changelog", label: "Changelog" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <nav className="wrap" aria-label="Main">
        <Link href="/" className="brand">
          <Image src="/brand/atlana.svg" alt="" width={32} height={32} priority />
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
          <li><a href={links.org}>GitHub</a></li>
        </ul>
      </nav>
    </header>
  );
}
