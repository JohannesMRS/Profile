"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, RoundedBoxGeometry } from "@react-three/drei";
import { Color, type InstancedMesh, MathUtils, Object3D } from "three";
import { scrollState } from "@/lib/scroll-store";
import { C, FINISH, focusOf, SEC } from "./shared";

const COLS = 12;
const ROWS = 4;
const PITCH = 0.045;
const PRESS = 0.011;
// Accent keys, lit amber like the lamp (Esc, Enter, Space-ish).
const ACCENT = new Set([0, COLS * 2 - 1, COLS * 3 + 5, COLS * 3 + 6]);

/**
 * One instanced mesh for all 48 caps (single draw call).
 * Hover presses a key; while Stack is in focus the keyboard "types" by itself.
 */
export default function Keyboard() {
  const mesh = useRef<InstancedMesh>(null);
  const count = COLS * ROWS;
  const dummy = useMemo(() => new Object3D(), []);
  const depth = useRef(new Float32Array(count)).current;
  const hovered = useRef(-1);
  const typing = useRef({ key: -1, until: 0, next: 0 });

  const base = useMemo(
    () => Array.from({ length: count }, (_, i) => [-((COLS - 1) * PITCH) / 2 + (i % COLS) * PITCH, -((ROWS - 1) * PITCH) / 2 + Math.floor(i / COLS) * PITCH] as const),
    [count],
  );

  useLayoutEffect(() => {
    const m = mesh.current!;
    const cap = new Color("#d8d0c4");
    const accent = new Color(C.lamp);
    for (let i = 0; i < count; i++) m.setColorAt(i, ACCENT.has(i) ? accent : cap);
    m.instanceColor!.needsUpdate = true;
  }, [count]);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const ty = typing.current;
    if (!scrollState.reducedMotion && focusOf(SEC.stack) > 0.6 && t > ty.next) {
      ty.key = Math.floor(Math.random() * count);
      ty.until = t + 0.09;
      ty.next = t + 0.08 + Math.random() * 0.22;
    }
    for (let i = 0; i < count; i++) {
      const down = i === hovered.current || (i === ty.key && t < ty.until);
      depth[i] = MathUtils.damp(depth[i], down ? PRESS : 0, 30, delta);
      dummy.position.set(base[i][0], 0.029 - depth[i], base[i][1]);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[0.05, 0, 0.25]} rotation={[0, -0.08, 0]}>
      <RoundedBox args={[0.58, 0.02, 0.22]} radius={0.007} smoothness={3} position={[0, 0.01, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...FINISH.plastic} />
      </RoundedBox>
      <instancedMesh
        ref={mesh}
        args={[undefined, undefined, count]}
        castShadow
        receiveShadow
        onPointerMove={(e) => {
          e.stopPropagation();
          hovered.current = e.instanceId ?? -1;
        }}
        onPointerOut={() => (hovered.current = -1)}
      >
        {/* rounded PBT-style caps: slightly textured, never glossy */}
        <RoundedBoxGeometry args={[0.038, 0.018, 0.038]} radius={0.005} smoothness={2} />
        <meshStandardMaterial roughness={0.55} />
      </instancedMesh>
    </group>
  );
}
