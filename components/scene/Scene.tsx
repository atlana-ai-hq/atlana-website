"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";
import Station from "./Station";
import Moons from "./Moons";
import Starfield from "./Starfield";
import MoonBody from "./MoonBody";
import StarCluster from "./StarCluster";
import BasaltColumns from "./BasaltColumns";
import { heroScroll } from "./scroll";
import type { SceneVariant } from "./variant";

/** Moves layers at different speeds with the hero's scroll progress (eased toward the target). */
function Parallax({ variant, onReady }: { variant: SceneVariant; onReady?: () => void }) {
  const { size, viewport } = useThree();
  const mobile = size.width <= 800;
  const worldPerPixel = viewport.height / Math.max(1, size.height);
  const focusScale = Math.min(1, (mobile ? Math.min(300, size.width * 0.8) : Math.min(650, size.width * 0.57)) / Math.max(1, size.height));
  const notified = useRef(false);
  const body = useRef<Group>(null);
  const moons = useRef<Group>(null);
  const stars = useRef<Group>(null);
  useFrame(({ camera }, dt) => {
    if (!notified.current && size.width > 0 && size.height > 0) {
      notified.current = true;
      // Fiber draws immediately after frame callbacks complete.
      queueMicrotask(() => onReady?.());
    }
    const p = heroScroll.progress;
    const k = Math.min(1, dt * 6);
    if (body.current) {
      body.current.position.y += (p * 1.2 - body.current.position.y) * k;
      body.current.rotation.x += (p * 0.5 - body.current.rotation.x) * k;
    }
    if (moons.current) moons.current.position.y += (p * 2.4 - moons.current.position.y) * k;
    if (stars.current) stars.current.position.y += (p * 0.4 - stars.current.position.y) * k;
    camera.position.z += (7 + p * 1.5 - camera.position.z) * k;
  });
  return (
    <>
      <group ref={stars}><Starfield /></group>
      <group
        position={mobile ? [0, (150 - size.height / 2) * worldPerPixel, 0] : [viewport.width * 0.25, 0, 0]}
        scale={focusScale}
      >
        <group ref={body}>
          {variant === "station" && <Station />}
          {variant === "moon" && <MoonBody />}
          {variant === "stars" && <StarCluster />}
          {variant === "basalt" && <BasaltColumns />}
        </group>
        {(variant === "station" || variant === "moon") && <group ref={moons}><Moons /></group>}
      </group>
    </>
  );
}

export default function Scene({ variant = "station", onReady }: { variant?: SceneVariant; onReady?: () => void }) {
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
        dpr={[1, 1.5]}
        frameloop={onScreen && tabVisible ? "always" : "never"}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={variant === "moon" ? 0.12 : 0.5} />
        <directionalLight position={[-4, 3, 5]} intensity={2.2} color="#e9e0ff" />
        <Parallax variant={variant} onReady={onReady} />
      </Canvas>
    </div>
  );
}
