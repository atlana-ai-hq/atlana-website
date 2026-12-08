"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

const arrayPositions = [-1.95, -1.13, 1.13, 1.95];

function SolarArray({ direction }: { direction: number }) {
  return (
    <group position={[0, direction * 0.98, 0]}>
      <mesh>
        <boxGeometry args={[0.64, 1.34, 0.055]} />
        <meshStandardMaterial color="#b49bff" roughness={0.55} />
      </mesh>
      {[-0.147, 0.147].map((column) => (
        <mesh key={column} position={[column, 0, 0]}>
          <boxGeometry args={[0.268, 1.28, 0.068]} />
          <meshStandardMaterial color="#5130ad" emissive="#301570" emissiveIntensity={0.45} metalness={0.28} roughness={0.45} />
        </mesh>
      ))}
      {[-0.46, -0.23, 0, 0.23, 0.46].map((row) => (
        <mesh key={row} position={[0, row, 0]}>
          <boxGeometry args={[0.58, 0.012, 0.075]} />
          <meshStandardMaterial color="#b49bff" />
        </mesh>
      ))}
    </group>
  );
}

export default function Station() {
  const body = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!body.current) return;
    const time = clock.elapsedTime;
    body.current.rotation.y = -0.38 + Math.sin(time * 0.45) * 0.25;
    body.current.rotation.x = 0.32 + Math.sin(time * 0.36) * 0.2;
  });

  return (
    <group rotation={[0, 0, -0.25]}>
      <group ref={body} rotation={[0.32, -0.38, 0]}>
        <mesh>
          <boxGeometry args={[4.4, 0.16, 0.2]} />
          <meshStandardMaterial color="#a897c8" metalness={0.48} roughness={0.48} />
        </mesh>
        {arrayPositions.map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.045, 0.045, 3.42, 8]} />
              <meshStandardMaterial color="#d9cbf5" metalness={0.35} roughness={0.45} />
            </mesh>
            <SolarArray direction={1} />
            <SolarArray direction={-1} />
          </group>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 1.9, 24]} />
          <meshStandardMaterial color="#e7e2ff" metalness={0.35} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.24]}>
          <cylinderGeometry args={[0.24, 0.24, 1.45, 24]} />
          <meshStandardMaterial color="#c9b9eb" metalness={0.32} roughness={0.48} />
        </mesh>
        {[-0.9, -0.42, 0.42, 0.9].map((depth) => (
          <mesh key={depth} position={[0, 0, depth]}>
            <torusGeometry args={[0.32, 0.035, 8, 24]} />
            <meshStandardMaterial color="#9681c4" roughness={0.56} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.98]}>
          <cylinderGeometry args={[0.17, 0.17, 0.11, 16]} />
          <meshStandardMaterial color="#685591" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
