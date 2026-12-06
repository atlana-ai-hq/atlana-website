"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
import Planet from "./Planet";
import Moons from "./Moons";
import Starfield from "./Starfield";
import { heroScroll } from "./scroll";

/** Moves layers at different speeds with the hero's scroll progress (eased toward the target). */
function Parallax() {
  const planet = useRef<Group>(null);
  const moons = useRef<Group>(null);
  const stars = useRef<Group>(null);
  useFrame(({ camera }, dt) => {
    const p = heroScroll.progress;
    const k = Math.min(1, dt * 6);
    if (planet.current) {
      planet.current.position.y += (p * 1.2 - planet.current.position.y) * k;
      planet.current.rotation.x += (p * 0.5 - planet.current.rotation.x) * k;
    }
    if (moons.current) moons.current.position.y += (p * 2.4 - moons.current.position.y) * k;
    if (stars.current) stars.current.position.y += (p * 0.4 - stars.current.position.y) * k;
    camera.position.z += (7 + p * 1.5 - camera.position.z) * k;
  });
  return (
    <>
      <group ref={stars}><Starfield /></group>
      <group ref={planet}><Planet /></group>
      <group ref={moons}><Moons /></group>
    </>
  );
}

export default function Scene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} className="hero-scene" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        frameloop={onScreen && tabVisible ? "always" : "never"}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={() => onReady?.()}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[-4, 3, 5]} intensity={2.2} color="#e9e0ff" />
        <Parallax />
      </Canvas>
    </div>
  );
}
