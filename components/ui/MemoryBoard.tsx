"use client";

import { useRef, useState } from "react";
import type { Img } from "@/lib/data";
import { variant } from "@/lib/images";
import { openDialog, unlockScroll } from "@/lib/modal";
import { tr, useLang, type Text } from "@/lib/i18n";
import T from "./T";

/** Stable pseudo-random tilt/offset per photo, so the board looks pinned by hand but never reshuffles. */
const jitter = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5; // -0.5..0.5
};

/**
 * Thumbnail that opens a full-screen corkboard of pinned polaroids.
 * Photos can be dragged around (moved by writing transform directly, no re-render)
 * and a click without a drag enlarges one. The board scrolls when photos overflow,
 * so 15 or more fit on a phone.
 */
export default function MemoryBoard({ images, title, period, className = "" }: { images: Img[]; title: Text; period: string; className?: string }) {
  const lang = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const offsets = useRef<Record<number, { x: number; y: number }>>({});
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);
  const topZ = useRef(10);
  const [open, setOpen] = useState<number | null>(null);
  const n = images.length;
  if (!n) return null;

  const onDown = (e: React.PointerEvent<HTMLButtonElement>, i: number) => {
    const o = offsets.current[i] ?? { x: 0, y: 0 };
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y, moved: false };
    // Touch keeps native scrolling on the board: a tap enlarges, a swipe scrolls
    // (the browser then sends pointercancel). Only mouse and pen drag photos.
    if (e.pointerType === "touch") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.zIndex = String(++topZ.current);
  };
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || e.pointerType === "touch") return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    d.moved = true;
    const o = { x: d.ox + dx, y: d.oy + dy };
    offsets.current[d.i] = o;
    e.currentTarget.style.translate = `${o.x}px ${o.y}px`;
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) setOpen(d.i);
  };

  const shown = open === null ? null : images[open];

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(null);
          openDialog(dialog.current);
        }}
        className={`group relative block overflow-hidden bg-surface outline outline-1 -outline-offset-1 outline-transparent transition-[outline-color] duration-[var(--dur-micro)] hover:outline-lamp ${className}`}
      >
        <span className="sr-only"><T v={{ en: "Open photos: ", id: "Buka foto: " }} /><T v={title} /></span>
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
            <span className="sr-only"><T v={{ en: " more", id: " lainnya" }} /></span>
          </span>
        )}
      </button>

      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-label={tr(title, lang)}
        onClose={() => {
          setOpen(null);
          unlockScroll();
        }}
        onKeyDown={(e) => {
          // Escape closes the enlarged photo first, then the board.
          if (e.key === "Escape" && open !== null) {
            e.preventDefault();
            setOpen(null);
          }
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-bg/95 p-0 text-fg backdrop:bg-bg/80"
      >
        <div className="flex h-full flex-col gap-4 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:gap-5 sm:p-8">
          <header className="flex items-start justify-between gap-4 px-2">
            <div>
              <h2 className="font-display text-3xl leading-tight text-balance sm:text-4xl"><T v={title} /></h2>
              <p className="mt-1 text-sm text-muted">
                {n} <T v={{ en: "photos. Drag them around, or tap one to enlarge.", id: "foto. Geser sesukamu, atau ketuk satu untuk memperbesar." }} />
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 shrink-0 rounded-full border border-line px-4 text-sm hover:border-lamp hover:text-lamp"
            >
              <T v={{ en: "Close", id: "Tutup" }} />
            </button>
          </header>

          <div className="cork relative min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-md border-[10px] border-cork-frame">
            <p className="ml-5 mt-5 inline-block -rotate-2 bg-cork-frame px-3 py-1 font-display text-2xl text-paper">{period}</p>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(130px,36vw),1fr))] gap-x-4 gap-y-8 p-4 pt-8 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-x-8 sm:gap-y-12 sm:p-10">
              {images.map((img, i) => (
                <li
                  key={img.src}
                  style={{
                    rotate: `${jitter(i, 1) * 12}deg`,
                    translate: `${jitter(i, 2) * 24}px ${jitter(i, 3) * 28}px`,
                  }}
                >
                  <button
                    type="button"
                    aria-label={`${lang === "id" ? "Perbesar" : "Enlarge"}: ${tr(img.alt || title, lang)}`}
                    onPointerDown={(e) => onDown(e, i)}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={() => (drag.current = null)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(i))}
                    className="polaroid relative block w-full select-none touch-pan-y cursor-grab bg-paper p-2 pb-0 text-left shadow-[0_10px_24px_var(--color-shade)] active:cursor-grabbing sm:p-2.5 sm:pb-0"
                  >
                    <span aria-hidden="true" className="pin absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full shadow-[0_3px_4px_var(--color-shade)]" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={variant(img.src, "thumb")}
                      alt=""
                      draggable={false}
                      width={480}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="pointer-events-none block aspect-[4/3] w-full object-cover"
                    />
                    <span className="block px-0.5 py-2 font-display text-sm leading-snug text-ink sm:text-base">{img.alt && <T v={img.alt} />}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {shown && (
          <div
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-bg/95 backdrop-blur-sm p-4 sm:flex-row sm:gap-10 sm:p-12"
            onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={variant(shown.src, "full")}
              alt={shown.alt ? tr(shown.alt, lang) : ""}
              width={1600}
              height={1000}
              decoding="async"
              className="max-h-[65dvh] w-auto max-w-full -rotate-1 bg-paper object-contain p-3 shadow-2xl sm:max-h-[80dvh] sm:max-w-[65vw]"
            />
            <div className="flex w-full max-w-xs flex-col gap-4">
              <p className="text-sm tabular-nums text-muted" aria-live="polite">
                {period}, {open! + 1}/{n}
              </p>
              <h3 className="font-display text-3xl leading-tight text-balance break-words">{shown.alt && <T v={shown.alt} />}</h3>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setOpen((open! - 1 + n) % n)} className="min-h-11 rounded-full border border-line px-4 text-sm hover:border-lamp hover:text-lamp">
                  <T v={{ en: "Previous", id: "Sebelumnya" }} />
                </button>
                <button type="button" onClick={() => setOpen((open! + 1) % n)} className="min-h-11 rounded-full border border-line px-4 text-sm hover:border-lamp hover:text-lamp">
                  <T v={{ en: "Next", id: "Berikutnya" }} />
                </button>
                <button type="button" autoFocus onClick={() => setOpen(null)} className="min-h-11 rounded-full border border-lamp px-4 text-sm text-lamp hover:bg-lamp hover:text-bg">
                  <T v={{ en: "Back to board", id: "Kembali ke papan" }} />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
