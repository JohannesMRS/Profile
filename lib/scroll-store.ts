import { NAV } from "./data";

// Mutable, non-reactive scroll state. Written on scroll by MotionProvider,
// read by the 3D camera rig inside useFrame. Never put this in React state.
export const scrollState = {
  /** 0..1 over the whole page */
  progress: 0,
  /** px/frame, signed */
  velocity: 0,
  /**
   * Continuous section index: 2.0 = sitting on NAV[2], 2.5 = halfway to NAV[3].
   * A section "arrives" when its top crosses the middle of the viewport.
   */
  section: 0,
  reducedMotion: false,
};

let tops: number[] = [];

/** Cache section tops (document coords). Call on load and resize, not per scroll. */
export function measureSections() {
  tops = NAV.map((n) => {
    const el = document.getElementById(n.id);
    return el ? el.getBoundingClientRect().top + scrollY : 0;
  });
}

export function updateSection(scrollTop: number) {
  if (!tops.length) return;
  const y = scrollTop + innerHeight * 0.5;
  const last = tops.length - 1;
  let i = 0;
  while (i < last && y >= tops[i + 1]) i++;
  const span = i < last ? tops[i + 1] - tops[i] : 1;
  const f = i < last ? Math.min(1, Math.max(0, (y - tops[i]) / span)) : 0;
  scrollState.section = i + f;
}

/**
 * DOM -> 3D bridge for hover/focus state. Same rule: plain mutable object,
 * written by DOM event handlers, read inside useFrame.
 */
export const uiState = {
  /** project shown on the monitor (hovered/focused row in Projects) */
  project: 0,
  /** pointer is over the portrait in About (DOM or 3D frame) */
  portrait: false,
};

/** 3D -> DOM: the monitor asks the matching ProjectDialog to open. */
export const OPEN_PROJECT = "workshop:open-project";

/**
 * Light/dark for the 3D scene. `target` is written by lib/theme.ts; `light`
 * eases toward it inside useFrame (0 = night lamp, 1 = daylight).
 */
export const themeState = { light: 0, target: 0 };
