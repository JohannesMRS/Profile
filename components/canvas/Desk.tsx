"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, MathUtils, Vector2, type MeshStandardMaterial, type PointLight, type SpotLight, Object3D } from "three";
import { RoundedBox } from "@react-three/drei";
import { scrollState, themeState } from "@/lib/scroll-store";
import { plasterTexture, woodTextures } from "./textures";

import { C, FINISH } from "./objects/shared";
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
    // In daylight the desk lamp is mostly off; the window does the work.
    const p = power.current * (1 - 0.85 * themeState.light);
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
        <meshStandardMaterial {...FINISH.powder} />
      </mesh>
      {/* lower arm */}
      <mesh position={[0.8, 0.32, -0.4]} rotation={[0, 0, 0.12]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.62, 12]} />
        <meshStandardMaterial {...FINISH.powder} />
      </mesh>
      {/* upper arm */}
      <mesh position={[0.7, 0.7, -0.34]} rotation={[0.3, 0, 1.0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 12]} />
        <meshStandardMaterial {...FINISH.powder} />
      </mesh>
      {/* shade, pointing down onto the desk */}
      <mesh position={LAMP_HEAD} rotation={[0.35, 0, 0.55]} castShadow>
        <coneGeometry args={[0.1, 0.14, 32, 1, true]} />
        <meshStandardMaterial {...FINISH.powder} side={2} />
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
  // Lathe profile: thick rim, straight wall, inner cavity, so it reads as a cup and not a cylinder.
  const profile = useMemo(
    () =>
      [
        [0, 0],
        [0.04, 0],
        [0.044, 0.004],
        [0.045, 0.12],
        [0.041, 0.12],
        [0.039, 0.115],
        [0.038, 0.01],
        [0, 0.01],
      ].map(([x, y]) => new Vector2(x, y)),
    [],
  );
  return (
    <group position={[-0.35, 0, -0.3]} rotation={[0, 0.6, 0]}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[profile, 40]} />
        <meshStandardMaterial color="#2a2320" roughness={0.22} metalness={0} side={2} />
      </mesh>
      {/* handle */}
      <mesh position={[0.047, 0.065, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.028, 0.007, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#2a2320" roughness={0.22} />
      </mesh>
    </group>
  );
}

const WALL_NIGHT = new Color(C.wall);
const WALL_DAY = new Color("#cbbca6");
// Tints multiplied over the neutral oak texture: dark walnut at night, natural oak by day.
const WOOD_NIGHT = new Color("#524847");
const WOOD_DAY = new Color("#f2e9dd");

/**
 * Wall and desk top: near-black plaster and dark walnut at night, warm plaster and
 * light oak in daylight, so dark display type over the desk still reads.
 */
function Room() {
  const wall = useRef<MeshStandardMaterial>(null);
  const top = useRef<MeshStandardMaterial>(null);
  const wood = useMemo(woodTextures, []);
  const plaster = useMemo(plasterTexture, []);
  useFrame(() => {
    wall.current?.color.lerpColors(WALL_NIGHT, WALL_DAY, themeState.light);
    top.current?.color.lerpColors(WOOD_NIGHT, WOOD_DAY, themeState.light);
  });
  return (
    <>
      {/* Rounded edges: a perfectly sharp box edge is what reads as "CG" first. */}
      <RoundedBox args={[3.2, 0.06, 1.5]} radius={0.012} smoothness={3} position={[0, -0.03, 0]} receiveShadow>
        <meshStandardMaterial ref={top} color={WOOD_NIGHT} map={wood.map} roughnessMap={wood.roughnessMap} roughness={0.85} envMapIntensity={0.6} />
      </RoundedBox>
      <mesh position={[0, 1, -0.76]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial ref={wall} color={C.wall} map={plaster} roughness={1} envMapIntensity={0.4} />
      </mesh>
    </>
  );
}

export default function Desk({ shadows }: { shadows: boolean }) {
  return (
    <group>
      <Room />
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
