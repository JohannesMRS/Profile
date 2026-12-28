"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, type Group, MathUtils, SRGBColorSpace } from "three";
import { SKILLS } from "@/lib/data";
import { C, progressOf, SEC } from "./shared";

/** Ruled notebook paper, drawn once into a canvas. */
function usePaper() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 360;
    const g = c.getContext("2d")!;
    g.fillStyle = C.paper;
    g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = "rgba(60,70,90,0.28)";
    g.lineWidth = 2;
    for (let y = 46; y < c.height; y += 18) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(c.width, y);
      g.stroke();
    }
    g.strokeStyle = "rgba(200,90,40,0.45)";
    g.beginPath();
    g.moveTo(34, 0);
    g.lineTo(34, c.height);
    g.stroke();
    // a few pencil "notes"
    g.strokeStyle = "rgba(30,28,26,0.55)";
    g.lineWidth = 2.5;
    for (let row = 0; row < 9; row++) {
      const y = 41 + row * 18 * 1.6;
      const w = 80 + ((row * 53) % 120);
      g.beginPath();
      g.moveTo(44, y);
      for (let x = 44; x < 44 + w; x += 6) g.lineTo(x, y + Math.sin(x * 0.7 + row) * 2);
      g.stroke();
    }
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
}

const PAGE_W = 0.3;
const PAGE_D = 0.42;

/** Open notebook. One page turns per skill while Skills scrolls past. */
export default function Notebook() {
  const paper = usePaper();
  const pages = useRef<(Group | null)[]>([]);
  const turn = useRef<number[]>(SKILLS.map(() => 0));

  useFrame((_, delta) => {
    // Spread the flips over the camera's dwell (first 45% of the section),
    // so the last page lands before the camera moves on to the keyboard.
    const p = progressOf(SEC.skills) / 0.42;
    pages.current.forEach((g, k) => {
      if (!g) return;
      const want = MathUtils.clamp(p * SKILLS.length - k, 0, 1);
      turn.current[k] = MathUtils.damp(turn.current[k], want, 8, delta);
      const f = turn.current[k];
      g.rotation.z = Math.PI * f;
      // lift slightly mid-flip so pages don't intersect
      g.position.y = 0.024 + k * 0.0015 + Math.sin(Math.PI * f) * 0.01;
    });
  });

  return (
    <group position={[-0.8, 0, 0.18]} rotation={[0, 0.25, 0]}>
      {/* cover */}
      <mesh position={[0, 0.003, 0]} receiveShadow>
        <boxGeometry args={[0.66, 0.006, 0.45]} />
        <meshStandardMaterial color={C.ink} roughness={0.8} />
      </mesh>
      {/* static page stacks */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (PAGE_W / 2 + 0.005), 0.012, 0]} castShadow receiveShadow>
          <boxGeometry args={[PAGE_W, 0.018, PAGE_D]} />
          <meshStandardMaterial attach="material-0" color={C.paper} roughness={0.95} />
          <meshStandardMaterial attach="material-1" color={C.paper} roughness={0.95} />
          <meshStandardMaterial attach="material-2" map={paper} roughness={0.95} />
          <meshStandardMaterial attach="material-3" color={C.paper} roughness={0.95} />
          <meshStandardMaterial attach="material-4" color={C.paper} roughness={0.95} />
          <meshStandardMaterial attach="material-5" color={C.paper} roughness={0.95} />
        </mesh>
      ))}
      {/* turning pages, hinged at the spine (x = 0) */}
      {SKILLS.map((s, k) => (
        <group key={s.title.en} ref={(g) => void (pages.current[k] = g)} position={[0, 0.024, 0]}>
          <mesh position={[PAGE_W / 2 + 0.005, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
            <planeGeometry args={[PAGE_W, PAGE_D]} />
            <meshStandardMaterial map={paper} roughness={0.95} side={2} />
          </mesh>
        </group>
      ))}
      {/* pen */}
      <mesh position={[0.36, 0.012, 0.05]} rotation={[Math.PI / 2, 0, 0.3]} castShadow>
        <cylinderGeometry args={[0.007, 0.007, 0.26, 8]} />
        <meshStandardMaterial color={C.lamp} metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}
