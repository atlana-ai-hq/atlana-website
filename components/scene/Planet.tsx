"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, DoubleSide, SRGBColorSpace, type Group, type Mesh } from "three";

/** Horizontal purple bands, echoing the logo. Drawn once on a small canvas. */
function makeBandTexture(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  const stops: [number, string][] = [
    [0, "#2a0f6b"], [0.18, "#5b2bc4"], [0.3, "#8a4dff"], [0.42, "#b49bff"],
    [0.5, "#7a3ff0"], [0.6, "#c7b4ff"], [0.72, "#6a35dc"], [0.86, "#4a1fa6"], [1, "#1c0950"],
  ];
  for (const [o, col] of stops) g.addColorStop(o, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export default function Planet() {
  const group = useRef<Group>(null);
  const body = useRef<Mesh>(null);
  const texture = useMemo(() => makeBandTexture(), []);

  useFrame((_, dt) => {
    if (body.current) body.current.rotation.y += dt * 0.12;
  });

  return (
    <group ref={group} rotation={[0.35, 0, -0.25]}>
      <mesh ref={body}>
        <sphereGeometry args={[1.4, 48, 32]} />
        <meshStandardMaterial map={texture} roughness={0.85} metalness={0} />
      </mesh>
      <mesh rotation={[Math.PI / 2 - 0.15, 0, 0]}>
        <ringGeometry args={[1.85, 2.5, 96]} />
        <meshBasicMaterial color="#b49bff" transparent opacity={0.45} side={DoubleSide} />
      </mesh>
    </group>
  );
}
