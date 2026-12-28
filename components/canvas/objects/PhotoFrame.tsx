"use client";

import { Suspense, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import { MathUtils, type MeshBasicMaterial, NearestFilter, SRGBColorSpace } from "three";
import { uiState } from "@/lib/scroll-store";
import { C, cover } from "./shared";

const PIC: [number, number] = [0.16, 0.22];

/** Pixel portrait that resolves into the real photo while either frame (3D or DOM) is hovered. */
function Portrait() {
  const [pixel, real] = useTexture(["/textures/portrait-pixel.webp", "/textures/portrait-real.webp"], (ts) => {
    for (const t of ts) {
      t.colorSpace = SRGBColorSpace;
      cover(t, PIC[0] / PIC[1]);
    }
    ts[0].magFilter = NearestFilter; // keep the pixels crisp
  });
  const top = useRef<MeshBasicMaterial>(null);
  const mix = useRef(0);

  // DOM side: the <figure data-portrait> in About drives the same flag.
  useEffect(() => {
    const over = (e: PointerEvent) => {
      if ((e.target as Element).closest?.("[data-portrait]")) uiState.portrait = true;
    };
    const out = (e: PointerEvent) => {
      if ((e.target as Element).closest?.("[data-portrait]")) uiState.portrait = false;
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, []);

  useFrame((_, delta) => {
    mix.current = MathUtils.damp(mix.current, uiState.portrait ? 1 : 0, 5, delta);
    if (top.current) top.current.opacity = mix.current;
  });

  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        uiState.portrait = true;
      }}
      onPointerOut={() => (uiState.portrait = false)}
    >
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={PIC} />
        <meshBasicMaterial map={pixel} color="#b8ada0" />
      </mesh>
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={PIC} />
        <meshBasicMaterial ref={top} map={real} color="#b8ada0" transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function PhotoFrame() {
  return (
    <group position={[1.05, 0, -0.18]} rotation={[0, -0.35, 0]}>
      <group position={[0, 0.14, 0]} rotation={[-0.12, 0, 0]}>
        <RoundedBox args={[0.2, 0.26, 0.015]} radius={0.004} smoothness={3} castShadow>
          <meshStandardMaterial color={C.woodDark} roughness={0.5} />
        </RoundedBox>
        {/* glass pane in front of the photo */}
        <mesh position={[0, 0, 0.0105]}>
          <planeGeometry args={PIC} />
          <meshStandardMaterial color="#000000" transparent opacity={0.08} roughness={0.05} envMapIntensity={1.2} depthWrite={false} />
        </mesh>
        <group position={[0, 0, 0.008]}>
          <Suspense
            fallback={
              <mesh>
                <planeGeometry args={PIC} />
                <meshStandardMaterial color={C.paper} />
              </mesh>
            }
          >
            <Portrait />
          </Suspense>
        </group>
      </group>
      {/* kickstand */}
      <mesh position={[0, 0.1, -0.06]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.04, 0.2, 0.008]} />
        <meshStandardMaterial color={C.woodDark} roughness={0.6} />
      </mesh>
    </group>
  );
}
