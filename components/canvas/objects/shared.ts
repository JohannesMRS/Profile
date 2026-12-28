import { MathUtils, type Texture } from "three";
import { scrollState } from "@/lib/scroll-store";

export const C = {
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

/** Shared surface finishes, so every object reads as a real material, not a flat colour. */
export const FINISH = {
  /** matte black powder coat: lamp, brackets */
  powder: { color: "#1d1b19", metalness: 0.35, roughness: 0.42 },
  /** satin plastic: monitor, keyboard case */
  plastic: { color: "#151413", metalness: 0.05, roughness: 0.38 },
  /** brushed aluminium: monitor stand */
  alu: { color: "#8c8884", metalness: 0.9, roughness: 0.32 },
} as const;

/** NAV indices, so objects know which section is "theirs". */
export const SEC = { home: 0, skills: 1, stack: 2, projects: 3, organization: 4, achievements: 5, about: 6, contact: 7 };

/**
 * Where the camera is along the stops, as a continuous index. It dwells on a
 * stop for the first 45% of a section, then travels. CameraRig uses the same
 * value, so "focus" always matches what is actually framed.
 */
export function cameraStop() {
  const s = scrollState.section;
  const i = Math.floor(s);
  // Reduced motion: cut instead of travel, halfway through the travel window,
  // so the cut lands where the smooth camera would be halfway there.
  if (scrollState.reducedMotion) return s - i < 0.725 ? i : i + 1;
  return i + MathUtils.smoothstep(s - i, 0.45, 1);
}

/** 1 while the camera is framing section `i`'s object, fading to 0 one stop away. */
export const focusOf = (i: number) => 1 - MathUtils.clamp(Math.abs(cameraStop() - i), 0, 1);

/** Progress through section `i`: 0 when it arrives, 1 when the next one arrives. */
export const progressOf = (i: number) => MathUtils.clamp(scrollState.section - i, 0, 1);

/** Crop a texture like CSS object-fit: cover onto a plane of the given aspect (w/h). */
export function cover(tex: Texture, planeAspect: number) {
  const img = tex.image as { width: number; height: number } | undefined;
  if (!img) return tex;
  const imgAspect = img.width / img.height;
  if (imgAspect > planeAspect) {
    tex.repeat.set(planeAspect / imgAspect, 1);
    tex.offset.set((1 - tex.repeat.x) / 2, 0);
  } else {
    tex.repeat.set(1, imgAspect / planeAspect);
    tex.offset.set(0, (1 - tex.repeat.y) / 2);
  }
  return tex;
}

/** Pointer cursor for clickable meshes (the canvas sits under the DOM). */
export const setCursor = (on: boolean) => {
  document.documentElement.style.cursor = on ? "pointer" : "";
};
