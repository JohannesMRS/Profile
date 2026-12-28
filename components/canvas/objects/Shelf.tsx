"use client";

import { useMemo, useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { woodTextures } from "../textures";
import { useFrame } from "@react-three/fiber";
import { type Group, MathUtils, type MeshStandardMaterial } from "three";
import { ACHIEVEMENTS } from "@/lib/data";
import { scrollState } from "@/lib/scroll-store";
import { C, FINISH, focusOf, SEC } from "./shared";

/** Wall shelf with one medal per achievement. Medals spin up while Achievements is in focus. */
export default function Shelf() {
  const medals = useRef<(Group | null)[]>([]);
  const mats = useRef<(MeshStandardMaterial | null)[]>([]);
  const spin = useRef(0);
  const n = ACHIEVEMENTS.length;
  const wood = useMemo(woodTextures, []);

  useFrame((state, delta) => {
    const f = focusOf(SEC.achievements);
    spin.current = MathUtils.damp(spin.current, scrollState.reducedMotion ? 0 : f * 1.6, 3, delta);
    medals.current.forEach((g, i) => {
      if (!g) return;
      g.rotation.y += spin.current * delta * (1 + i * 0.15);
      // settle facing the camera when out of focus
      if (f < 0.05) g.rotation.y = MathUtils.damp(g.rotation.y % (Math.PI * 2), 0, 4, delta);
      g.position.y = 0.105 + Math.sin(state.clock.elapsedTime * 1.4 + i) * 0.004 * f;
    });
    for (const m of mats.current) if (m) m.emissiveIntensity = 0.05 + f * 0.35;
  });

  return (
    <group position={[1.0, 1.18, -0.64]}>
      <RoundedBox args={[0.72, 0.025, 0.2]} radius={0.006} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#6e5a48" map={wood.map} roughnessMap={wood.roughnessMap} roughness={0.8} />
      </RoundedBox>
      {/* brackets */}
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, -0.05, -0.06]}>
          <boxGeometry args={[0.015, 0.08, 0.08]} />
          <meshStandardMaterial {...FINISH.powder} />
        </mesh>
      ))}
      {ACHIEVEMENTS.map((a, i) => (
        <group key={a.title.en} position={[-0.255 + (i * 0.51) / (n - 1), 0.105, 0]} ref={(g) => void (medals.current[i] = g)}>
          {/* ribbon */}
          <mesh position={[0, 0.075, -0.004]}>
            <boxGeometry args={[0.03, 0.07, 0.003]} />
            <meshStandardMaterial color={i % 2 ? "#7a2e24" : "#23324a"} roughness={0.8} />
          </mesh>
          {/* disc */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.055, 0.01, 40]} />
            <meshStandardMaterial
              ref={(m) => void (mats.current[i] = m)}
              color={C.gold}
              emissive={C.lamp}
              emissiveIntensity={0.05}
              metalness={0.85}
              roughness={0.28}
            />
          </mesh>
          {/* inner ring */}
          <mesh position={[0, 0, 0.006]}>
            <torusGeometry args={[0.038, 0.003, 8, 40]} />
            <meshStandardMaterial color="#8a6424" metalness={0.9} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
