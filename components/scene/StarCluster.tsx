"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BufferGeometry, CanvasTexture, Float32BufferAttribute, type Group, type Sprite } from "three";

/** The same shape as the still image: [x, y, z, size]. */
const STARS: [number, number, number, number][] = [
  [-2.4, -1.6, 0.4, 0.7], [-1.1, 0.3, -0.3, 1.1], [0.2, -0.6, 0.6, 0.65],
  [1.5, 1.6, -0.5, 1.25], [2.4, 0.8, 0.2, 0.55], [-0.6, 1.9, 0.3, 0.6],
];
const EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5]];

/** Soft glow with four light rays, drawn once on a canvas. */
function makeHalo(): CanvasTexture {
  const s = 256, c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,248,225,1)");
  g.addColorStop(0.12, "rgba(255,225,150,0.55)");
  g.addColorStop(0.4, "rgba(180,155,255,0.12)");
  g.addColorStop(1, "rgba(180,155,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  ctx.globalCompositeOperation = "lighter";
  for (const [w, h] of [[s, 3], [3, s]]) {
    const r = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    r.addColorStop(0, "rgba(255,244,214,0.8)");
    r.addColorStop(1, "rgba(255,244,214,0)");
    ctx.fillStyle = r;
    ctx.fillRect((s - w) / 2, (s - h) / 2, w, h);
  }
  return new CanvasTexture(c);
}

export default function StarCluster() {
  const group = useRef<Group>(null);
  const halos = useRef<(Sprite | null)[]>([]);
  const halo = useMemo(() => makeHalo(), []);
  const lines = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(EDGES.flatMap(([a, b]) => [...STARS[a].slice(0, 3), ...STARS[b].slice(0, 3)]), 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.15) * 0.45;
      group.current.rotation.x = Math.sin(t * 0.11) * 0.12;
    }
    halos.current.forEach((h, i) => {
      if (!h) return;
      const s = STARS[i][3] * 2.2 * (1 + Math.sin(t * 1.3 + i * 1.7) * 0.12);
      h.scale.set(s, s, 1);
    });
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#ffe7a8" transparent opacity={0.35} />
      </lineSegments>
      {STARS.map(([x, y, z, size], i) => (
        <group key={i} position={[x, y, z]}>
          {/* Lit core: the key light gives it a bright side and a shaded side. */}
          <mesh>
            <sphereGeometry args={[size * 0.16, 32, 24]} />
            <meshStandardMaterial color="#ffe7a8" emissive="#ffb84a" emissiveIntensity={0.9} roughness={0.4} />
          </mesh>
          <sprite ref={(el) => { halos.current[i] = el; }}>
            <spriteMaterial map={halo} transparent blending={AdditiveBlending} depthWrite={false} />
          </sprite>
          <pointLight color="#ffd98a" intensity={size * 1.5} distance={2.5} />
        </group>
      ))}
    </group>
  );
}
