import Image from "next/image";

/** The pre-rendered fallback and LCP image for a 3D hero. */
export default function StillHero({ src = "/brand/planet.svg" }: { src?: string }) {
  return <Image className="hero-art" src={src} alt="" width={440} height={440} priority />;
}
