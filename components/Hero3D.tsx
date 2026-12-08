"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import StillHero from "./StillHero";
import { heroScroll } from "./scene/scroll";
import { STILLS, type SceneVariant } from "./scene/variant";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia(REDUCED).matches;
const getReducedServer = () => true; // server render: assume still

function canRun3D(): boolean {
  if (navigator.hardwareConcurrency <= 2) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

export default function Hero3D({ variant = "station" }: { variant?: SceneVariant }) {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedServer);
  const [capable, setCapable] = useState<boolean | null>(null);
  const [scene, setScene] = useState<"loading" | "live" | "still">("loading");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || capable !== null) return;
    const t = setTimeout(() => setCapable(canRun3D()), 0);
    return () => clearTimeout(t);
  }, [capable, reduced]);

  const enabled = capable === true && !reduced;
  useEffect(() => {
    if (!enabled || scene !== "loading") return;
    // Stick with the fallback once it appears, even if the canvas loads later.
    const t = setTimeout(() => setScene((current) => current === "loading" ? "still" : current), 5000);
    return () => clearTimeout(t);
  }, [enabled, scene]);

  useEffect(() => {
    if (!enabled || scene === "still") {
      heroScroll.progress = 0;
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = root.current?.closest(".hero");
      if (!el) return;
      const r = el.getBoundingClientRect();
      heroScroll.progress = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled, scene]);

  const still = capable === false || scene === "still";
  const live = enabled && scene === "live";
  return (
    <div ref={root} className={`hero-visual${live ? " is-live" : ""}${still ? " is-still" : ""}`}>
      <StillHero src={STILLS[variant]} />
      {enabled && !still && (
        <Scene variant={variant} onReady={() => setScene((current) => current === "loading" ? "live" : current)} />
      )}
    </div>
  );
}
