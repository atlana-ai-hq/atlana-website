"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

/** Hexagonal basalt columns, the same shape as the still image: [x, z, height]. */
export const COLUMNS: [number, number, number][] = [
  [0, 0, 3.2], [0.87, 0.5, 2.6], [-0.87, 0.5, 2.8], [0, -1, 2.3],
  [0.87, -0.5, 2.0], [-0.87, -0.5, 1.7], [0, 1, 2.1], [1.74, 0, 1.5],
  [-1.74, 0, 1.3],
];

/** A cluster of columns, each a six-sided prism, slowly turning. The tops catch a warm light: recorded history. */
export default function BasaltColumns() {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.12;
      group.current.rotation.x = 0.35 + Math.sin(t * 0.2) * 0.05;
    }
  });
  return (
    <group ref={group} position={[0, -0.6, 0]}>
      {COLUMNS.map(([x, z, h], i) => (
        <group key={i} position={[x * 1.02, h / 2, z * 1.02]}>
          <mesh>
            <cylinderGeometry args={[0.5, 0.5, h, 6, 1]} />
            <meshStandardMaterial color="#4a5163" roughness={0.85} metalness={0.1} flatShading />
          </mesh>
          {/* The polished top of each column. */}
          <mesh position={[0, h / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 6]}>
            <circleGeometry args={[0.47, 6]} />
            <meshStandardMaterial color="#c9d4e8" emissive="#ffb84a" emissiveIntensity={0.08 + (h / 3.2) * 0.12} roughness={0.4} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 4.5, 1.5]} color="#ffd98a" intensity={6} distance={9} />
    </group>
  );
}
