import Image from "next/image";
import Link from "next/link";
import { links } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Link href="/" className="brand">
            <Image src="/brand/org.svg" alt="" width={45} height={31} />
            Atlana
          </Link>
          <p>Open source under the MIT license.</p>
        </div>
        <ul aria-label="Footer">
          <li><Link href="/station">Station</Link></li>
          <li><Link href="/moons">Moons</Link></li>
          <li><Link href="/constellations">Constellations</Link></li>
          <li><Link href="/basalto">Basalto</Link></li>
          <li><Link href="/changelog">Changelog</Link></li>
          <li><a href={links.atlanaSpec}>Spec</a></li>
          <li><a href={links.atlanaContributing}>Contributing</a></li>
          <li><a href={links.org}>GitHub</a></li>
        </ul>
      </div>
    </footer>
  );
}
