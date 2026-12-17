"use client";

import { useRef, useState } from "react";
import type { Img } from "@/lib/data";

/** Thumbnail button that opens a native <dialog> gallery. */
export default function Lightbox({ images, title, className = "" }: { images: Img[]; title: string; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  if (!images.length) return null;

  const go = (d: number) => setI((v) => (v + d + images.length) % images.length);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setI(0);
          ref.current?.showModal();
        }}
        className={`group relative block overflow-hidden bg-surface ${className}`}
        aria-label={`Open photos: ${title} (${images.length})`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[0].src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale-[0.4] transition duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
        {images.length > 1 && (
          <span className="absolute bottom-2 right-2 bg-bg/80 px-1.5 text-[11px] tabular-nums">+{images.length - 1}</span>
        )}
      </button>

      <dialog
        ref={ref}
        aria-label={title}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto max-h-[90dvh] w-[min(1100px,92vw)] bg-surface text-fg p-0 backdrop:bg-bg/85 backdrop:backdrop-blur-sm"
      >
        <figure className="flex flex-col">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i].src} alt={images[i].alt ?? ""} className="max-h-[75dvh] w-full object-contain bg-bg" />
          <figcaption className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 text-xs">
            <span className="text-muted">{images[i].alt || title}</span>
            <span className="flex items-center gap-1 shrink-0">
              {images.length > 1 && (
                <>
                  <button type="button" className="min-h-11 px-3 hover:text-lamp" onClick={() => go(-1)} aria-label="Previous photo">
                    ←
                  </button>
                  <span className="tabular-nums text-muted" aria-live="polite">
                    {i + 1}/{images.length}
                  </span>
                  <button type="button" className="min-h-11 px-3 hover:text-lamp" onClick={() => go(1)} aria-label="Next photo">
                    →
                  </button>
                </>
              )}
              <button type="button" className="min-h-11 px-3 hover:text-lamp" onClick={() => ref.current?.close()}>
                Close
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
