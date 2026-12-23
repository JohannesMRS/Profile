"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/data";
import { variant } from "@/lib/images";
import { openDialog, unlockScroll } from "@/lib/modal";

/** Fewer photos than this stay on an arc instead of spreading round a sparse ring. */
const MIN_SLOTS = 9;
/** Pixels of horizontal drag that turn the ring by one photo. */
const DRAG_PER_STEP = 140;

/**
 * Thumbnail that opens a full-screen 3D ring of photos (CSS perspective, no WebGL).
 * Drag, arrow keys or the buttons turn it; the photo in front gets full resolution.
 * Rotation during a drag is written straight to the ring's style, so React only
 * re-renders when the front photo changes.
 */
export default function MemoryArc({ images, title, period, className = "" }: { images: Img[]; title: string; period: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const [i, setI] = useState(0); // unbounded, so turning always takes the short way
  const n = images.length;
  const step = 360 / Math.max(n, MIN_SLOTS);
  // Radius that leaves a small gap between neighbouring cards: (w / 2) / tan(step / 2)
  const k = 0.56 / Math.tan((step * Math.PI) / 360);
  const front = ((i % n) + n) % n;

  const turn = useCallback(
    (to: number) => {
      // On an arc (not a full ring) stop at both ends.
      setI(n < MIN_SLOTS ? Math.max(0, Math.min(n - 1, to)) : to);
    },
    [n],
  );

  const place = (deg: number, animate: boolean) => {
    const el = ring.current;
    if (!el) return;
    el.style.transition = animate ? "" : "none";
    el.style.transform = `translateZ(calc(var(--w) * ${-k})) rotateY(${deg}deg)`;
  };

  useEffect(() => place(-i * step, true));

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") turn(i + 1);
      if (e.key === "ArrowLeft") turn(i - 1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [i, turn]);

  if (!n) return null;

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) d.moved = true;
    place(-(i - dx / DRAG_PER_STEP) * step, false);
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const steps = Math.round((e.clientX - d.x) / DRAG_PER_STEP);
    place(-i * step, true);
    if (steps) turn(i - steps);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setI(0);
          openDialog(dialog.current);
        }}
        className={`group relative block overflow-hidden bg-surface outline outline-1 -outline-offset-1 outline-transparent transition-[outline-color] duration-[var(--dur-micro)] hover:outline-lamp ${className}`}
      >
        <span className="sr-only">Open photos: {title}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={variant(images[0].src, "thumb")}
          alt=""
          width={480}
          height={360}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale-[0.4] transition-[filter] duration-700 ease-[var(--ease-out)] group-hover:grayscale-0"
        />
        {n > 1 && (
          <span className="absolute bottom-2 right-2 bg-bg/80 px-1.5 text-[11px] tabular-nums">
            <span className="sr-only">, </span>+{n - 1}
            <span className="sr-only"> more</span>
          </span>
        )}
      </button>

      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-label={title}
        onClose={unlockScroll}
        className="memory-arc m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-bg/95 p-0 text-fg backdrop:bg-bg/80"
      >
        <div className="flex h-full flex-col">
          <header className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-8">
            <div>
              <h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
              <p className="mt-1 text-sm text-muted">Drag sideways or use the arrow keys</p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 shrink-0 rounded-full border border-line px-4 text-sm hover:border-lamp hover:text-lamp"
            >
              Close
            </button>
          </header>

          <div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative min-h-0 flex-1 cursor-grab touch-none select-none [perspective:1600px] active:cursor-grabbing"
          >
            <div
              ref={ring}
              className="memory-ring absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
            >
              {images.map((img, k2) => {
                const isFront = k2 === front;
                return (
                  <figure
                    key={img.src}
                    aria-hidden={!isFront}
                    onClick={() => {
                      if (drag.current?.moved || isFront) return;
                      // shortest way round to the clicked photo
                      let d = k2 - front;
                      if (n >= MIN_SLOTS && Math.abs(d) > n / 2) d -= Math.sign(d) * n;
                      turn(i + d);
                    }}
                    style={{ transform: `rotateY(${k2 * step}deg) translateZ(calc(var(--w) * ${k}))` }}
                    className={`absolute m-0 w-[calc(var(--w)+1rem)] -translate-x-1/2 -translate-y-1/2 bg-fg p-2 pb-0 shadow-2xl [backface-visibility:hidden] transition-opacity duration-[var(--dur-reveal)] ${isFront ? "opacity-100" : "opacity-55"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={variant(img.src, isFront ? "full" : "thumb")}
                      alt=""
                      draggable={false}
                      width={480}
                      height={360}
                      decoding="async"
                      className="pointer-events-none block aspect-[4/3] w-full bg-bg object-cover"
                    />
                    <figcaption className="px-1 py-3 font-display text-base leading-snug text-bg">{img.alt}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <footer className="flex flex-col items-center gap-3 px-5 pb-6 sm:pb-10">
            <p className="text-center font-display text-2xl" aria-live="polite">
              {images[front].alt}
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => turn(i - 1)}
                disabled={n < MIN_SLOTS && i <= 0}
                className="min-h-11 rounded-full border border-line px-5 text-sm hover:border-lamp hover:text-lamp disabled:opacity-40"
              >
                Previous
              </button>
              <span className="min-w-24 text-center text-xs tabular-nums text-muted">
                {period}, {front + 1}/{n}
              </span>
              <button
                type="button"
                onClick={() => turn(i + 1)}
                disabled={n < MIN_SLOTS && i >= n - 1}
                className="min-h-11 rounded-full border border-lamp px-5 text-sm text-lamp hover:bg-lamp hover:text-bg disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
