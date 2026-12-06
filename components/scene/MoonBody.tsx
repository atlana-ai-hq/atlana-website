"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BackSide, CanvasTexture, SRGBColorSpace, type Mesh } from "three";

/** Deterministic PRNG so the craters are the same on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Silver-blue surface with maria and shaded craters; the same canvas doubles as the bump map. */
function makeSurface(): CanvasTexture {
  const w = 512, h = 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, "#c9d6f2");
  base.addColorStop(0.5, "#b4c3e6");
  base.addColorStop(1, "#c3cfee");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const r = rng(11);
  // Dark maria.
  for (let i = 0; i < 9; i++) {
    const x = r() * w, y = h * 0.2 + r() * h * 0.6, rad = 20 + r() * 50;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, "rgba(90,105,150,0.45)");
    g.addColorStop(1, "rgba(90,105,150,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // Craters: dark floor, lit rim on the lower right.
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = 10 + r() * (h - 20), rad = 1.5 + r() * r() * 9;
    ctx.fillStyle = "rgba(80,92,135,0.35)";
    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(240,245,255,0.45)";
    ctx.lineWidth = Math.max(1, rad * 0.25);
    ctx.beginPath(); ctx.arc(x, y, rad, -0.2, Math.PI * 0.8); ctx.stroke();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export default function MoonBody() {
  const body = useRef<Mesh>(null);
  const surface = useMemo(() => makeSurface(), []);

  useFrame((_, dt) => {
    if (body.current) body.current.rotation.y += dt * 0.08;
  });

  return (
    <group rotation={[0.15, 0, -0.1]}>
      <mesh ref={body}>
        <sphereGeometry args={[1.6, 64, 48]} />
        <meshStandardMaterial map={surface} bumpMap={surface} bumpScale={1.5} roughness={0.95} metalness={0} />
      </mesh>
      {/* Atmosphere-like glow around the limb. */}
      <mesh scale={1.06}>
        <sphereGeometry args={[1.6, 48, 32]} />
        <meshBasicMaterial color="#a9c4ff" transparent opacity={0.07} side={BackSide} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}
