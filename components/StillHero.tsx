import Image from "next/image";

/** The pre-rendered fallback and LCP image for the hero. */
export default function StillHero() {
  return <Image className="hero-art" src="/brand/atlana.svg" alt="" width={440} height={440} priority />;
}
