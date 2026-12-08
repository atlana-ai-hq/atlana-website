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

export default function Hero3D({ variant = "station" }: { variant?: SceneVariant }) {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedServer);
  const [capable, setCapable] = useState<boolean | null>(null);
  const probed = capable !== null;
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The head script already probed before first paint; reuse its answer so the scene starts at once.
    const run = () => setCapable(canRun3D());
    const t = setTimeout(run, 0);
    return () => clearTimeout(t);
  }, []);

  // If the scene has not drawn within 5 s (lost context, slow GPU), show the still image.
  const [late, setLate] = useState(false);
  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => setLate(true), 5000);
    return () => clearTimeout(t);
  }, [ready]);

  const enabled = capable === true && !reduced;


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
    <div ref={root} className={`hero-visual${enabled && ready ? " is-live" : ""}${(probed && !enabled) || late ? " is-still" : ""}`}>
      <StillHero src={STILLS[variant]} />
      {enabled && <Scene variant={variant} onReady={() => setReady(true)} />}
    </div>
  );
}
