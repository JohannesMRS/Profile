"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import CameraRig from "./CameraRig";
import Desk from "./Desk";

/**
 * The persistent 3D layer. Loaded with next/dynamic (ssr: false) from Stage.tsx,
 * so three.js never ships in the server bundle or blocks first paint.
 */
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
      {/* Moonlight fill so silhouettes survive when the lamp is off. */}
      <hemisphereLight args={["#3a4250", "#0b0a09", 0.35]} />
      <directionalLight position={[-3, 2.5, 2]} intensity={0.25} color="#8fa3c0" />
      <Desk shadows={!mobile} />
      <CameraRig mobile={mobile} />
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(mobile ? [1, 1.5] : [1, 2])} flipflops={3} onFallback={() => setDpr(1)} />
    </Canvas>
  );
}
