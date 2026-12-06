"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

const ORBITS = [
  { radius: 2.9, size: 0.16, speed: 0.35, tilt: [0.5, 0, 0.2], phase: 0 },
  { radius: 3.5, size: 0.11, speed: 0.22, tilt: [-0.3, 0, -0.4], phase: 2.1 },
  { radius: 4.1, size: 0.13, speed: 0.15, tilt: [0.2, 0, 0.6], phase: 4.2 },
] as const;

function Moon({ radius, size, speed, tilt, phase }: (typeof ORBITS)[number]) {
  const pivot = useRef<Group>(null);
  useFrame((_, dt) => {
    if (pivot.current) pivot.current.rotation.y += dt * speed;
  });
  return (
    <group rotation={[...tilt]}>
      <group ref={pivot} rotation={[0, phase, 0]}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[size, 16, 12]} />
          <meshStandardMaterial color="#a9c4ff" emissive="#a9c4ff" emissiveIntensity={0.25} />
        </mesh>
      </group>
    </group>
  );
}

export default function Moons() {
  return (
    <>
      {ORBITS.map((o, i) => (
        <Moon key={i} {...o} />
      ))}
    </>
  );
}
