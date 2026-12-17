import { Vector3 } from "three";

/**
 * One camera stop per NAV entry, in the same order.
 * Desk top sits at y = 0, the wall at z = -0.75, desk spans x -1.6..1.6.
 *
 * `look` is deliberately offset from the object so it lands on the half of the
 * screen the DOM content leaves free (content left -> object right, and back).
 * `lookMobile` centres the object, because on mobile the text spans full width.
 */
export type Anchor = { pos: Vector3; look: Vector3; lookMobile: Vector3 };

const a = (pos: [number, number, number], look: [number, number, number], lookMobile = look): Anchor => ({
  pos: new Vector3(...pos),
  look: new Vector3(...look),
  lookMobile: new Vector3(...lookMobile),
});

export const ANCHORS: Anchor[] = [
  // home: wide establishing shot, lamp in frame
  a([0.2, 1.55, 3.1], [0.15, 0.25, -0.1]),
  // skills: notebook (object on the right)
  a([-0.6, 1.15, 1.45], [-1.15, 0.0, 0.05], [-0.8, 0.02, 0.18]),
  // stack: keyboard (object on the left)
  a([0.0, 1.0, 1.35], [0.45, 0.0, 0.15], [0.05, 0.0, 0.25]),
  // projects: monitor (object on the right)
  a([-0.3, 0.7, 1.25], [-0.45, 0.42, -0.42], [0.0, 0.45, -0.4]),
  // organization: corkboard on the wall (object on the left)
  a([-1.0, 1.12, 0.95], [-0.76, 0.95, -0.74], [-1.0, 0.92, -0.74]),
  // achievements: wall shelf with medals (object on the right)
  a([0.8, 1.35, 0.85], [0.7, 1.28, -0.62], [1.0, 1.28, -0.62]),
  // about: photo frame (object on the left)
  a([0.85, 0.5, 1.0], [1.3, 0.14, -0.18], [1.02, 0.14, -0.18]),
  // contact: pull back, lamp goes off
  a([0.0, 2.3, 3.8], [0.0, 0.1, -0.1]),
];
