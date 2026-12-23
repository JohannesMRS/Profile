"use client";

import { useRef, useState } from "react";
import type { Img } from "@/lib/data";
import { variant } from "@/lib/images";
import { openDialog, unlockScroll } from "@/lib/modal";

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
          openDialog(ref.current);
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
        {images.length > 1 && (
          <span className="absolute bottom-2 right-2 bg-bg/80 px-1.5 text-[11px] tabular-nums">
            <span className="sr-only">, </span>+{images.length - 1}
            <span className="sr-only"> more</span>
          </span>
        )}
      </button>

      <dialog
        ref={ref}
        data-lenis-prevent
        onClose={unlockScroll}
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
          <img
            src={variant(images[i].src, "full")}
            alt={images[i].alt ?? ""}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="max-h-[75dvh] w-full h-auto object-contain bg-bg"
          />
          <figcaption className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 text-xs">
            <span className="text-muted">{images[i].alt || title}</span>
            <span className="flex items-center gap-1 shrink-0">
              {images.length > 1 && (
                <>
                  <button type="button" className="min-h-11 px-3 hover:text-lamp" onClick={() => go(-1)} >
                    Previous
                  </button>
                  <span className="tabular-nums text-muted" aria-live="polite">
                    {i + 1}/{images.length}
                  </span>
                  <button type="button" className="min-h-11 px-3 hover:text-lamp" onClick={() => go(1)} >
                    Next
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
