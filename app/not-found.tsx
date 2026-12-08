import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <p className="eyebrow">404</p>
          <h1>Lost in orbit.</h1>
          <p className="lead">This page doesn&apos;t exist. Try <Link href="/">the home page</Link>, <Link href="/station">Station</Link>, <Link href="/moons">moons</Link> or <Link href="/constellations">Constellations</Link>.</p>
        </div>
      </div>
    </section>
  );
}
