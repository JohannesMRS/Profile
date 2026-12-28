"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color, MathUtils, Object3D, type DirectionalLight, type Fog, type HemisphereLight, type SpotLight } from "three";
import { scrollState, themeState } from "@/lib/scroll-store";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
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
function Daylight({ shadows }: { shadows: boolean }) {
  const hemi = useRef<HemisphereLight>(null);
  const win = useRef<DirectionalLight>(null);
  // Sunlight through a window on the left: a soft-edged pool with real falloff
  // across wall and desk, the gradient a flat ambient light can never give.
  const sun = useRef<SpotLight>(null);
  const [sunTarget] = useState(() => {
    const o = new Object3D();
    o.position.set(0.3, 0.2, -0.5);
    return o;
  });
  useEffect(() => {
    themeState.target = document.documentElement.dataset.theme === "light" ? 1 : 0;
    themeState.light = themeState.target; // no fade on first load
  }, []);
  useFrame(({ scene }, delta) => {
    const t = themeState;
    t.light = scrollState.reducedMotion ? t.target : MathUtils.damp(t.light, t.target, 6, delta);
    const k = t.light;
    // Reflections of the room: a hint at night (lamp glints on metal), full by day.
    scene.environmentIntensity = 0.12 + 0.68 * k;
    if (sun.current) sun.current.intensity = 22 * k;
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
      <primitive object={sunTarget} />
      <spotLight
        ref={sun}
        position={[-2.6, 2.4, 1.4]}
        target={sunTarget}
        color="#fff3e2"
        intensity={0}
        angle={0.55}
        penumbra={1}
        decay={1.2}
        distance={9}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-radius={6}
      />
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
      <Daylight shadows={!mobile} />
      {/* Image-based lighting from a small studio of light cards, baked once (no HDR download). */}
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff4e6" position={[-4, 2, 1]} rotation-y={Math.PI / 2} scale={[3, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#dfe6f0" position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer form="rect" intensity={0.6} color="#f2ece2" position={[3, 1, 3]} rotation-y={-Math.PI / 4} scale={[4, 2, 1]} />
      </Environment>
      {/* Soft contact shadows where objects sit on the desk: grounds them instead of floating. */}
      <ContactShadows position={[0, 0.002, 0]} scale={[3.1, 1.45]} resolution={512} blur={2.2} far={0.5} opacity={0.55} frames={1} color="#1a120a" />
      <Desk shadows={!mobile} />
      <CameraRig mobile={mobile} />
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(mobile ? [1, 1.5] : [1, 2])} flipflops={3} onFallback={() => setDpr(1)} />
    </Canvas>
  );
}
