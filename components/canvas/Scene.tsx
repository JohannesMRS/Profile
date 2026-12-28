"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color, MathUtils, type DirectionalLight, type Fog, type HemisphereLight } from "three";
import { scrollState, themeState } from "@/lib/scroll-store";
import { PerformanceMonitor } from "@react-three/drei";
import CameraRig from "./CameraRig";
import Desk from "./Desk";

/**
 * The persistent 3D layer. Loaded with next/dynamic (ssr: false) from Stage.tsx,
 * so three.js never ships in the server bundle or blocks first paint.
 */
const NIGHT = new Color("#0b0a09");
const DAY = new Color("#f2ece2");
const SKY_NIGHT = new Color("#3a4250");
const SKY_DAY = new Color("#cfd8e6");
const WIN_NIGHT = new Color("#8fa3c0");
const WIN_DAY = new Color("#fff1dc");

/**
 * Night (moonlight + desk lamp) to daylight (sky + window). Eases themeState.light
 * toward its target and mutates the scene directly; React never re-renders for it.
 */
function Daylight() {
  const hemi = useRef<HemisphereLight>(null);
  const win = useRef<DirectionalLight>(null);
  useEffect(() => {
    themeState.target = document.documentElement.dataset.theme === "light" ? 1 : 0;
    themeState.light = themeState.target; // no fade on first load
  }, []);
  useFrame(({ scene }, delta) => {
    const t = themeState;
    t.light = scrollState.reducedMotion ? t.target : MathUtils.damp(t.light, t.target, 6, delta);
    const k = t.light;
    (scene.background as Color).lerpColors(NIGHT, DAY, k);
    const fog = scene.fog as Fog;
    fog.color.lerpColors(NIGHT, DAY, k);
    fog.far = 7 + 5 * k;
    if (hemi.current) {
      hemi.current.color.lerpColors(SKY_NIGHT, SKY_DAY, k);
      hemi.current.groundColor.lerpColors(NIGHT, DAY, k * 0.6);
      hemi.current.intensity = 0.35 + 0.75 * k;
    }
    if (win.current) {
      win.current.color.lerpColors(WIN_NIGHT, WIN_DAY, k);
      win.current.intensity = 0.25 + 1.35 * k;
    }
  });
  return (
    <>
      {/* Moonlight fill at night so silhouettes survive when the lamp is off; sky light by day. */}
      <hemisphereLight ref={hemi} args={["#3a4250", "#0b0a09", 0.35]} />
      <directionalLight ref={win} position={[-3, 2.5, 2]} intensity={0.25} color="#8fa3c0" />
    </>
  );
}

export default function Scene() {
  // Decided once on mount: coarse pointer or narrow screen = low quality tier.
  const [mobile] = useState(() => matchMedia("(max-width: 767px), (pointer: coarse)").matches);
  const [dpr, setDpr] = useState<number | [number, number]>(mobile ? [1, 1.5] : [1, 2]);

  return (
    <Canvas
      dpr={dpr}
      shadows={mobile ? false : "percentage"}
      camera={{ position: [0.2, 1.55, 3.1], fov: mobile ? 55 : 38, near: 0.05, far: 20 }}
      gl={{ antialias: !mobile, powerPreference: "high-performance" }}
      // Pointer follows the whole page; the canvas itself sits under the DOM.
      eventSource={typeof document !== "undefined" ? document.documentElement : undefined}
      eventPrefix="client"
    >
      <color attach="background" args={["#0b0a09"]} />
      <fog attach="fog" args={["#0b0a09", 2.5, 7]} />
      <Daylight />
      <Desk shadows={!mobile} />
      <CameraRig mobile={mobile} />
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(mobile ? [1, 1.5] : [1, 2])} flipflops={3} onFallback={() => setDpr(1)} />
    </Canvas>
  );
}
