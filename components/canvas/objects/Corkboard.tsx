"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import { corkTexture } from "../textures";
import { type Group, MathUtils, SRGBColorSpace } from "three";
import { scrollState } from "@/lib/scroll-store";
import { C, cover } from "./shared";

const PHOTO: [number, number] = [0.15, 0.12];
// [x, y, base tilt] on the board, one per organization photo texture
const SLOTS: [number, number, number][] = [
  [-0.22, 0.08, -0.07],
  [-0.03, 0.1, 0.05],
  [0.16, 0.07, -0.03],
  [0.05, -0.13, 0.08],
];
const URLS = SLOTS.map((_, i) => `/textures/org-${i}.webp`);

/**
 * Polaroids hang from a pin at their top edge. Scroll velocity kicks a damped
 * spring, so the photos swing when you scroll and settle when you stop.
 */
function Polaroids() {
  const textures = useTexture(URLS, (ts) => {
    for (const t of ts) {
      t.colorSpace = SRGBColorSpace;
      cover(t, PHOTO[0] / PHOTO[1]);
    }
  });
  const groups = useRef<(Group | null)[]>([]);
  const sim = useRef(SLOTS.map(() => ({ a: 0, v: 0 }))).current;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const kick = scrollState.reducedMotion ? 0 : MathUtils.clamp(scrollState.velocity, -40, 40) * 0.0009;
    const t = state.clock.elapsedTime;
    sim.forEach((s, i) => {
      // spring towards rest, pushed by scroll; slightly different mass per photo
      const k = 38 + i * 6;
      s.v += (-k * s.a - 3.2 * s.v + kick * (i % 2 ? 1 : -1) * k) * dt;
      s.a += s.v * dt;
      const g = groups.current[i];
      if (g) g.rotation.z = SLOTS[i][2] + s.a + Math.sin(t * 0.8 + i) * 0.006;
    });
  });

  return (
    <>
      {SLOTS.map(([x, y], i) => (
        <group key={i} position={[x, y + 0.1, 0.014]} ref={(g) => void (groups.current[i] = g)}>
          {/* pin */}
          <mesh position={[0, 0, 0.008]}>
            <sphereGeometry args={[0.008, 12, 12]} />
            <meshStandardMaterial color={i === 2 ? C.lamp : "#a33a2a"} roughness={0.4} />
          </mesh>
          {/* the polaroid hangs below its pin */}
          <group position={[0, -0.1, 0]}>
            <mesh castShadow>
              <planeGeometry args={[0.17, 0.2]} />
              <meshStandardMaterial color="#e9e3d8" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.02, 0.001]}>
              <planeGeometry args={PHOTO} />
              <meshStandardMaterial map={textures[i]} roughness={0.7} />
            </mesh>
          </group>
        </group>
      ))}
    </>
  );
}

export default function Corkboard() {
  const cork = useMemo(corkTexture, []);
  return (
    <group position={[-1.0, 0.9, -0.735]}>
      <mesh receiveShadow>
        <boxGeometry args={[0.7, 0.48, 0.02]} />
        <meshStandardMaterial color="#c8b49c" map={cork} roughness={1} />
      </mesh>
      {/* frame */}
      <RoundedBox args={[0.74, 0.52, 0.018]} radius={0.005} smoothness={3} position={[0, 0, -0.002]} castShadow>
        <meshStandardMaterial color={C.woodDark} roughness={0.6} />
      </RoundedBox>
      <Suspense fallback={null}>
        <Polaroids />
      </Suspense>
    </group>
  );
}
