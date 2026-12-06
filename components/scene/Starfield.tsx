"use client";

import { useMemo } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";

/** Deterministic PRNG so the sky is the same on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const CONSTELLATION: [number, number][] = [[-7, 3], [-5.2, 4.4], [-3.6, 3.4], [-2, 5]];

export default function Starfield({ count = 600 }: { count?: number }) {
  const stars = useMemo(() => {
    const r = rng(7);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (r() - 0.5) * 40;
      pos[i * 3 + 1] = (r() - 0.5) * 24;
      pos[i * 3 + 2] = -8 - r() * 12;
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return g;
  }, [count]);

  const lines = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < CONSTELLATION.length - 1; i++) {
      const [a, b] = [CONSTELLATION[i], CONSTELLATION[i + 1]];
      pts.push(a[0], a[1], -6, b[0], b[1], -6);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  const nodes = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(CONSTELLATION.flatMap(([x, y]) => [x, y, -6]), 3));
    return g;
  }, []);

  return (
    <group>
      <points geometry={stars}>
        <pointsMaterial color="#ffffff" size={0.05} sizeAttenuation transparent opacity={0.7} />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#ffe7a8" transparent opacity={0.45} />
      </lineSegments>
      <points geometry={nodes}>
        <pointsMaterial color="#ffe7a8" size={0.14} sizeAttenuation />
      </points>
    </group>
  );
}
