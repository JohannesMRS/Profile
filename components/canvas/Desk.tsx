"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type MeshStandardMaterial, type PointLight, type SpotLight, Object3D } from "three";
import { scrollState } from "@/lib/scroll-store";

import { C } from "./objects/shared";
import Notebook from "./objects/Notebook";
import Keyboard from "./objects/Keyboard";
import Monitor from "./objects/Monitor";
import Corkboard from "./objects/Corkboard";
import Shelf from "./objects/Shelf";
import PhotoFrame from "./objects/PhotoFrame";

const LAMP_HEAD: [number, number, number] = [0.62, 0.78, -0.28];

/** The lamp is the only real light source: on at load, off at Contact. */
function Lamp({ shadows }: { shadows: boolean }) {
  const spot = useRef<SpotLight>(null);
  const bulb = useRef<PointLight>(null);
  // Warm light bounced off the desk onto the wall, so wall objects read in the dark.
  const bounce = useRef<PointLight>(null);
  const glow = useRef<MeshStandardMaterial>(null);
  const target = useMemo(() => {
    const o = new Object3D();
    o.position.set(-0.15, 0, 0.15);
    return o;
  }, []);
  const power = useRef(0);

  useFrame((state, delta) => {
    // Flicker on during the first second, then follow scroll (dim out on the last stop).
    const t = state.clock.elapsedTime;
    const boot = t < 0.25 ? 0 : t < 0.9 ? (Math.sin(t * 60) > 0.2 ? 1 : 0.15) : 1;
    const out = MathUtils.clamp(scrollState.section - 6.3, 0, 0.7) / 0.7; // 0..1 into Contact
    const want = scrollState.reducedMotion ? 1 - out : boot * (1 - out * 0.92);
    power.current = MathUtils.damp(power.current, want, 10, delta);
    const p = power.current;
    if (spot.current) spot.current.intensity = 6 * p;
    if (bounce.current) bounce.current.intensity = 0.9 * p;
    if (bulb.current) bulb.current.intensity = 0.6 * p;
    if (glow.current) glow.current.emissiveIntensity = 0.2 + 5 * p;
  });

  return (
    <group>
      {/* base */}
      <mesh position={[0.82, 0.015, -0.42]} castShadow receiveShadow>
        <cylinderGeometry args={[0.11, 0.12, 0.03, 32]} />
        <meshStandardMaterial color={C.metal} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* lower arm */}
      <mesh position={[0.8, 0.32, -0.4]} rotation={[0, 0, 0.12]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.62, 12]} />
        <meshStandardMaterial color={C.metal} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* upper arm */}
      <mesh position={[0.7, 0.7, -0.34]} rotation={[0.3, 0, 1.0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 12]} />
        <meshStandardMaterial color={C.metal} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* shade, pointing down onto the desk */}
      <mesh position={LAMP_HEAD} rotation={[0.35, 0, 0.55]} castShadow>
        <coneGeometry args={[0.1, 0.14, 32, 1, true]} />
        <meshStandardMaterial color={C.metal} metalness={0.5} roughness={0.45} side={2} />
      </mesh>
      {/* bulb */}
      <mesh position={[LAMP_HEAD[0] - 0.02, LAMP_HEAD[1] - 0.05, LAMP_HEAD[2] + 0.02]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial ref={glow} color={C.lamp} emissive={C.lamp} emissiveIntensity={0} toneMapped={false} />
      </mesh>

      <primitive object={target} />
      <spotLight
        ref={spot}
        position={[LAMP_HEAD[0], LAMP_HEAD[1] - 0.04, LAMP_HEAD[2]]}
        target={target}
        color={C.lamp}
        intensity={0}
        angle={0.95}
        penumbra={0.85}
        distance={4}
        decay={1.6}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <pointLight ref={bounce} position={[0, 0.5, 0.4]} color="#d98c3a" intensity={0} distance={3.2} decay={1.4} />
      <pointLight ref={bulb} position={LAMP_HEAD} color={C.lamp} intensity={0} distance={1.6} decay={2} />
    </group>
  );
}

function Mug() {
  return (
    <mesh position={[-0.35, 0.06, -0.3]} castShadow receiveShadow>
      <cylinderGeometry args={[0.045, 0.04, 0.12, 24]} />
      <meshStandardMaterial color="#2a2320" roughness={0.5} />
    </mesh>
  );
}

export default function Desk({ shadows }: { shadows: boolean }) {
  return (
    <group>
      {/* desk top */}
      <mesh position={[0, -0.03, 0]} receiveShadow>
        <boxGeometry args={[3.2, 0.06, 1.5]} />
        <meshStandardMaterial color={C.wood} roughness={0.75} />
      </mesh>
      {/* wall */}
      <mesh position={[0, 1, -0.76]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color={C.wall} roughness={1} />
      </mesh>
      <Lamp shadows={shadows} />
      <Notebook />
      <Keyboard />
      <Monitor />
      <Corkboard />
      <Shelf />
      <PhotoFrame />
      <Mug />
    </group>
  );
}
