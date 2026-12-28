"use client";

import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import { type MeshBasicMaterial, MathUtils, SRGBColorSpace } from "three";
import { PROJECTS } from "@/lib/data";
import { OPEN_PROJECT, scrollState, uiState } from "@/lib/scroll-store";
import { cover, FINISH, focusOf, SEC, setCursor } from "./shared";

const SCREEN: [number, number] = [0.86, 0.48];
const URLS = PROJECTS.map((_, i) => `/textures/project-${i}.webp`);

function Screen() {
  const textures = useTexture(URLS, (ts) => {
    for (const t of ts) {
      t.colorSpace = SRGBColorSpace;
      cover(t, SCREEN[0] / SCREEN[1]);
      // anchor to the top of the page screenshot, like a browser viewport
      t.offset.y = 1 - t.repeat.y;
    }
  });
  const mat = useRef<MeshBasicMaterial>(null);
  const shown = useRef(-1);
  const bright = useRef(0);

  useFrame((_, delta) => {
    const m = mat.current;
    if (!m) return;
    // Away from Projects the screen idles through the work, one every 4 s.
    const idle = focusOf(SEC.projects) < 0.5 && !scrollState.reducedMotion;
    const want = idle ? Math.floor(performance.now() / 4000) % textures.length : uiState.project;
    if (want !== shown.current) {
      shown.current = want;
      m.map = textures[want];
      m.needsUpdate = true;
      bright.current = 0.15; // CRT-ish blink on change
    }
    // Standby (~15% grey after sRGB) when it's just furniture; it only wakes up
    // once Projects is more than halfway in.
    const target = 0.02 + 0.78 * MathUtils.smoothstep(focusOf(SEC.projects), 0.5, 1);
    bright.current = MathUtils.damp(bright.current, target, 6, delta);
    m.color.setScalar(bright.current);
  });

  const clickable = () => focusOf(SEC.projects) > 0.6;

  return (
    <mesh
      position={[0, 0.45, 0.016]}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (clickable()) setCursor(true);
      }}
      onPointerOut={() => setCursor(false)}
      onClick={(e) => {
        if (!clickable()) return;
        e.stopPropagation();
        dispatchEvent(new CustomEvent(OPEN_PROJECT, { detail: shown.current }));
      }}
    >
      <planeGeometry args={SCREEN} />
      <meshBasicMaterial ref={mat} toneMapped={false} />
    </mesh>
  );
}

/** Monitor whose screen shows the project you hover (or idles through all of them). */
export default function Monitor() {
  return (
    <group position={[0, 0, -0.42]}>
      {/* brushed aluminium foot and neck */}
      <RoundedBox args={[0.26, 0.014, 0.18]} radius={0.006} smoothness={3} position={[0, 0.007, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...FINISH.alu} />
      </RoundedBox>
      <RoundedBox args={[0.05, 0.3, 0.022]} radius={0.008} smoothness={3} position={[0, 0.16, -0.025]} castShadow>
        <meshStandardMaterial {...FINISH.alu} />
      </RoundedBox>
      {/* satin plastic body with softened corners */}
      <RoundedBox args={[0.9, 0.52, 0.03]} radius={0.012} smoothness={4} position={[0, 0.45, 0]} castShadow>
        <meshStandardMaterial {...FINISH.plastic} />
      </RoundedBox>
      {/* glass over the panel: a faint reflection of the room, like a real screen */}
      <mesh position={[0, 0.45, 0.0168]}>
        <planeGeometry args={[0.875, 0.495]} />
        <meshStandardMaterial color="#000000" transparent opacity={0.12} roughness={0.06} metalness={0} envMapIntensity={1.4} depthWrite={false} />
      </mesh>
      <Suspense
        fallback={
          <mesh position={[0, 0.45, 0.016]}>
            <planeGeometry args={SCREEN} />
            <meshBasicMaterial color="#121a1c" />
          </mesh>
        }
      >
        <Screen />
      </Suspense>
      {/* soft screen glow on the desk */}
      <pointLight position={[0, 0.42, 0.25]} color="#9fb6c8" intensity={0.25} distance={0.9} decay={2} />
    </group>
  );
}
