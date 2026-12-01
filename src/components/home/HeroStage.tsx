"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HeroArt } from "./HeroArt";
import css from "./Hero.module.css";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function canRun3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** Static poster first (fast, accessible); the 3D scene loads after paint and cross-fades in. */
export function HeroStage() {
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // after first paint, so the static poster stays the LCP element
    const t = setTimeout(() => setUse3D(canRun3D()), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={css.stage} data-ready={ready}>
      <HeroArt className={css.art} />
      {use3D ? (
        <div className={css.canvas}>
          <HeroScene onReady={() => setReady(true)} />
        </div>
      ) : null}
    </div>
  );
}
