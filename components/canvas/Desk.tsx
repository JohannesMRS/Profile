"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Instance, Instances } from "@react-three/drei";
import { MathUtils, type MeshStandardMaterial, type PointLight, type SpotLight, Object3D } from "three";
import { scrollState } from "@/lib/scroll-store";

// Palette pulled from design-system/MASTER.md, darkened for physically lit materials.
const C = {
  wall: "#17130f",
  wood: "#3b2a1d",
  woodDark: "#241a12",
  paper: "#d9cfbf",
  ink: "#1b1815",
  metal: "#2c2824",
  cork: "#6b4b30",
  gold: "#c8973f",
  lamp: "#ffb547",
};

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

function Notebook() {
  return (
    <group position={[-0.8, 0, 0.18]} rotation={[0, 0.25, 0]}>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.16, 0, 0]} rotation={[0, 0, side * -0.04]}>
          <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 0.02, 0.42]} />
            <meshStandardMaterial color={C.paper} roughness={0.95} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.003, 0]} receiveShadow>
        <boxGeometry args={[0.66, 0.006, 0.45]} />
        <meshStandardMaterial color={C.ink} roughness={0.8} />
      </mesh>
      {/* pen */}
      <mesh position={[0.36, 0.012, 0.05]} rotation={[Math.PI / 2, 0, 0.3]} castShadow>
        <cylinderGeometry args={[0.007, 0.007, 0.26, 8]} />
        <meshStandardMaterial color={C.lamp} metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Keyboard() {
  const keys = useMemo(() => {
    const out: [number, number][] = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) out.push([-0.2475 + c * 0.045, -0.0675 + r * 0.045]);
    return out;
  }, []);
  return (
    <group position={[0.05, 0, 0.25]} rotation={[0, -0.08, 0]}>
      <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.58, 0.02, 0.22]} />
        <meshStandardMaterial color={C.metal} roughness={0.55} metalness={0.3} />
      </mesh>
      <Instances limit={keys.length} castShadow receiveShadow>
        <boxGeometry args={[0.038, 0.018, 0.038]} />
        <meshStandardMaterial color="#d8d0c4" roughness={0.6} />
        {keys.map(([x, z], i) => (
          <Instance key={i} position={[x, 0.029, z]} />
        ))}
      </Instances>
    </group>
  );
}

function Monitor() {
  return (
    <group position={[0, 0, -0.42]}>
      <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.26, 0.02, 0.18]} />
        <meshStandardMaterial color={C.metal} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.16, -0.02]} castShadow>
        <boxGeometry args={[0.05, 0.3, 0.03]} />
        <meshStandardMaterial color={C.metal} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.9, 0.52, 0.03]} />
        <meshStandardMaterial color="#0f0d0c" roughness={0.4} />
      </mesh>
      {/* screen: stage 5 puts project screenshots here */}
      <mesh position={[0, 0.45, 0.016]}>
        <planeGeometry args={[0.86, 0.48]} />
        <meshStandardMaterial color="#121a1c" emissive="#1d2a2c" emissiveIntensity={0.6} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Corkboard() {
  const notes: [number, number, number, string][] = [
    [-0.18, 0.06, -0.08, C.paper],
    [0.1, 0.1, 0.06, C.paper],
    [0.02, -0.12, -0.03, C.lamp],
  ];
  return (
    <group position={[-1.0, 0.9, -0.735]}>
      <mesh receiveShadow>
        <boxGeometry args={[0.7, 0.48, 0.02]} />
        <meshStandardMaterial color={C.cork} roughness={1} />
      </mesh>
      {notes.map(([x, y, r, col], i) => (
        <mesh key={i} position={[x, y, 0.012]} rotation={[0, 0, r]} castShadow>
          <planeGeometry args={[0.16, 0.19]} />
          <meshStandardMaterial color={col} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Shelf() {
  return (
    <group position={[1.0, 1.18, -0.64]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.025, 0.2]} />
        <meshStandardMaterial color={C.woodDark} roughness={0.8} />
      </mesh>
      {[-0.18, 0.02, 0.2].map((x, i) => (
        <mesh key={x} position={[x, 0.085, 0]} rotation={[Math.PI / 2, 0, 0.2 * (i - 1)]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.012, 32]} />
          <meshStandardMaterial color={C.gold} metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function PhotoFrame() {
  return (
    <group position={[1.05, 0, -0.18]} rotation={[0, -0.35, 0]}>
      <mesh position={[0, 0.14, 0]} rotation={[-0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.2, 0.26, 0.015]} />
        <meshStandardMaterial color={C.woodDark} roughness={0.6} />
      </mesh>
      {/* stage 5: portrait texture */}
      <mesh position={[0, 0.14, 0.009]} rotation={[-0.12, 0, 0]}>
        <planeGeometry args={[0.16, 0.22]} />
        <meshStandardMaterial color={C.paper} roughness={0.9} />
      </mesh>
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
