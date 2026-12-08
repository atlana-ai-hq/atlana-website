import Link from "next/link";
import { links } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>Atlana is open source under the MIT license.</p>
        <ul aria-label="Footer">
          <li><Link href="/station">Station</Link></li>
          <li><Link href="/moons">moons</Link></li>
          <li><Link href="/constellations">Constellations</Link></li>
          <li><Link href="/changelog">Changelog</Link></li>
          <li><a href={links.atlanaSpec}>Spec</a></li>
          <li><a href={links.atlanaContributing}>Contributing</a></li>
          <li><a href={links.org}>GitHub</a></li>
        </ul>
      </div>
    </footer>
  );
}
