import { CanvasTexture, NoColorSpace, RepeatWrapping, SRGBColorSpace } from "three";

/**
 * Procedural surface textures, drawn once on a 2D canvas: no image downloads.
 * Colour maps are near-neutral so a material's `color` can tint them between
 * night and day (see Desk.tsx).
 */

/** Deterministic pseudo-random, so the grain is the same on every load. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function make(w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, seed: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!, rng(seed));
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Long oak grain running along the desk, with knots of darker and lighter streaks. */
function grain(g: CanvasRenderingContext2D, r: () => number, w: number, h: number, base: string, dark: string, light: string) {
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y0 = r() * h;
    const amp = 1 + r() * 4;
    // Whole waves across the width, so the grain meets itself where the texture wraps.
    const freq = (Math.PI * 2 * (1 + Math.floor(r() * 2))) / w;
    const phase = r() * Math.PI * 2;
    g.strokeStyle = r() > 0.45 ? dark : light;
    g.globalAlpha = 0.04 + r() * 0.16;
    g.lineWidth = 0.6 + r() * 2.6;
    g.beginPath();
    for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 + Math.sin(x * freq + phase) * amp);
    g.stroke();
  }
  // fine pores
  g.globalAlpha = 0.05;
  g.fillStyle = dark;
  for (let i = 0; i < 9000; i++) g.fillRect(r() * w, r() * h, 1 + r() * 3, 1);
  g.globalAlpha = 1;
}

export function woodTextures() {
  const map = make(1024, 512, (g, r) => grain(g, r, 1024, 512, "#bd9a6e", "#7a5634", "#d9bd94"), 7);
  map.colorSpace = SRGBColorSpace;
  // Grain is slightly glossier than the flat wood between it: the varnish catches light along it.
  const roughnessMap = make(1024, 512, (g, r) => grain(g, r, 1024, 512, "#c8c8c8", "#9a9a9a", "#e6e6e6"), 7);
  roughnessMap.colorSpace = NoColorSpace;
  return { map, roughnessMap };
}

/** Soft mottled plaster; reads as a painted wall instead of a flat plane. */
export function plasterTexture() {
  const t = make(
    512,
    512,
    (g, r) => {
      g.fillStyle = "#f0ebe3";
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2200; i++) {
        const x = r() * 512;
        const y = r() * 512;
        const rad = 3 + r() * 18;
        const grad = g.createRadialGradient(x, y, 0, x, y, rad);
        const v = r() > 0.5 ? "255,255,255" : "120,105,90";
        grad.addColorStop(0, `rgba(${v},${0.012 + r() * 0.022})`);
        grad.addColorStop(1, `rgba(${v},0)`);
        g.fillStyle = grad;
        g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
    },
    11,
  );
  t.colorSpace = SRGBColorSpace;
  t.repeat.set(4, 2);
  return t;
}

/** Cork: dense granules of light and dark crumbs, the texture that makes it read as cork at all. */
export function corkTexture() {
  const t = make(
    512,
    512,
    (g, r) => {
      g.fillStyle = "#b08a62";
      g.fillRect(0, 0, 512, 512);
      const tones = ["#8a6440", "#c9a57c", "#6e4d2f", "#d8b88f"];
      for (let i = 0; i < 26000; i++) {
        g.fillStyle = tones[Math.floor(r() * tones.length)];
        g.globalAlpha = 0.25 + r() * 0.5;
        const s = 1 + r() * 2.5;
        g.fillRect(r() * 512, r() * 512, s, s);
      }
      g.globalAlpha = 1;
    },
    23,
  );
  t.colorSpace = SRGBColorSpace;
  t.repeat.set(1.4, 1);
  return t;
}
