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
  if ((navigator.hardwareConcurrency ?? 0) <= 2) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero3D({ variant = "planet" }: { variant?: SceneVariant }) {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedServer);
  const [capable, setCapable] = useState(false);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Defer the capability probe until the browser is idle so it never competes with LCP.
    const run = () => setCapable(canRun3D());
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 200);
    return () => clearTimeout(t);
  }, []);

  const enabled = capable && !reduced;

  useEffect(() => {
    if (!enabled) {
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
  }, [enabled]);

  return (
    <div ref={root} className={`hero-visual${enabled && ready ? " is-live" : ""}`}>
      <StillHero src={STILLS[variant]} />
      {enabled && <Scene variant={variant} onReady={() => setReady(true)} />}
    </div>
  );
}
