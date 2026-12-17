"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CatmullRomCurve3, MathUtils, Vector3 } from "three";
import { scrollState } from "@/lib/scroll-store";
import { ANCHORS } from "./anchors";

const smooth = (e0: number, e1: number, x: number) => {
  const t = MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Moves the default camera along a Catmull-Rom rail through ANCHORS.
 * Reads scrollState in useFrame (no React state), so scrolling never re-renders.
 */
export default function CameraRig({ mobile }: { mobile: boolean }) {
  const { posCurve, lookCurve } = useMemo(
    () => ({
      posCurve: new CatmullRomCurve3(ANCHORS.map((x) => x.pos), false, "centripetal"),
      lookCurve: new CatmullRomCurve3(ANCHORS.map((x) => (mobile ? x.lookMobile : x.look)), false, "centripetal"),
    }),
    [mobile],
  );

  const pos = useRef(new Vector3()).current;
  const look = useRef(new Vector3()).current;
  const curLook = useRef<Vector3 | null>(null);
  const tmp = useRef(new Vector3()).current;

  useFrame((state, delta) => {
    const n = ANCHORS.length - 1;
    const s = scrollState.section;
    const i = Math.floor(s);
    // Dwell: hold on the object for the first half of a section, then travel.
    // Reduced motion: snap to the nearest stop instead of travelling.
    const eased = scrollState.reducedMotion ? Math.round(s) : i + smooth(0.45, 1, s - i);
    const t = MathUtils.clamp(eased / n, 0, 1);

    posCurve.getPoint(t, pos);
    lookCurve.getPoint(t, look);

    // Subtle mouse parallax (desktop only).
    if (!mobile && !scrollState.reducedMotion) {
      pos.x += state.pointer.x * 0.06;
      pos.y += state.pointer.y * 0.035;
    }

    const cam = state.camera;
    if (!curLook.current || scrollState.reducedMotion) {
      cam.position.copy(pos);
      curLook.current = look.clone();
    } else {
      // Frame-rate independent damping.
      const k = 1 - Math.exp(-delta * 4);
      cam.position.lerp(pos, k);
      curLook.current.lerp(look, k);
    }
    tmp.copy(curLook.current);
    cam.lookAt(tmp);
  });

  return null;
}
