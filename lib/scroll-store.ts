// Mutable, non-reactive scroll state. Written by MotionProvider every frame,
// read by the 3D camera rig (stage 4) inside useFrame. Never put this in React state.
export const scrollState = {
  /** 0..1 over the whole page */
  progress: 0,
  /** px/frame, signed */
  velocity: 0,
  reducedMotion: false,
};
