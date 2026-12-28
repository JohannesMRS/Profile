"use client";

import { useEffect, useRef, useState } from "react";
import { OPEN_PROJECT, uiState } from "@/lib/scroll-store";
import type { Project } from "@/lib/data";
import { variant } from "@/lib/images";
import { openDialog, unlockScroll } from "@/lib/modal";
import { tr, useLang, type L } from "@/lib/i18n";
import T from "./T";

/** A project row that opens its case study in a native <dialog>. */
export default function ProjectDialog({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLDialogElement>(null);
  const n = String(index + 1).padStart(2, "0");
  const lang = useLang();
  const shots = [{ src: p.screenshot, alt: { en: "Home page", id: "Halaman utama" } as L | string }, ...(p.screenshots ?? []).map((s) => ({ src: s.src, alt: s.alt ?? "" }))];
  const [shot, setShot] = useState(0);

  // Clicking the 3D monitor while it shows this project opens this dialog.
  useEffect(() => {
    const onOpen = (e: Event) => (e as CustomEvent<number>).detail === index && openDialog(ref.current);
    addEventListener(OPEN_PROJECT, onOpen);
    return () => removeEventListener(OPEN_PROJECT, onOpen);
  }, [index]);

  const show = () => {
    uiState.project = index;
  };

  return (
    <>
      <button
        type="button"
        onClick={() => openDialog(ref.current)}
        onPointerEnter={show}
        onFocus={show}
        className="group grid w-full grid-cols-[3ch_1fr] md:grid-cols-[3ch_1fr_auto] items-baseline gap-x-6 gap-y-2 border-t border-line py-8 text-left"
      >
        <span className="text-xs text-muted tabular-nums">{n}</span>
        <span>
          <span className="block font-display text-[clamp(2rem,5vw,4rem)] leading-none tracking-[-0.02em] transition-[color,transform] duration-500 ease-[var(--ease-out)] group-hover:translate-x-3 group-hover:text-lamp">
            <span translate="no">{p.title}</span>
          </span>
          <span className="mt-3 block text-sm text-muted"><T v={p.short} /></span>
        </span>
        <span className="col-start-2 md:col-start-auto text-xs text-muted">
          <T v={p.category} />
        </span>
      </button>

      <dialog
        ref={ref}
        data-lenis-prevent
        onClose={() => {
          setShot(0);
          unlockScroll();
        }}
        aria-labelledby={`p-${index}`}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-surface p-0 text-fg backdrop:bg-bg/85 backdrop:backdrop-blur-sm md:m-auto md:h-[min(760px,90dvh)] md:w-[min(1200px,94vw)] md:overflow-hidden md:border md:border-line"
      >
        <div className="grid md:h-full md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* Screens: stays put on desktop while the case study scrolls beside it */}
          <div className="relative flex flex-col gap-3 bg-bg p-3 pt-[calc(4rem+env(safe-area-inset-top))] md:min-h-0 md:gap-4 md:p-6">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="absolute right-3 top-[calc(0.75rem+env(safe-area-inset-top))] min-h-11 rounded-full border border-line bg-surface px-4 text-sm hover:border-lamp hover:text-lamp md:hidden"
            >
              <T v={{ en: "Close", id: "Tutup" }} />
            </button>
            <div className="flex aspect-[16/10] items-center justify-center overflow-hidden md:aspect-auto md:min-h-0 md:flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={shots[shot].src}
                src={variant(shots[shot].src, "full")}
                alt={`${p.title}: ${tr(shots[shot].alt, lang)}`}
                width={1600}
                height={1000}
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {shots.length > 1 && (
              <div className="flex gap-3 overflow-x-auto" role="group" aria-label={lang === "id" ? "Tampilan" : "Screens"}>
                {shots.map((s, k) => (
                  <button
                    key={s.src}
                    type="button"
                    aria-pressed={k === shot}
                    aria-label={tr(s.alt, lang)}
                    onClick={() => setShot(k)}
                    className={`h-16 w-24 shrink-0 overflow-hidden border-2 transition-[border-color] duration-[var(--dur-micro)] md:h-[72px] md:w-[120px] ${k === shot ? "border-lamp" : "border-line hover:border-muted"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={variant(s.src, "thumb")} alt="" width={480} height={300} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Case study */}
          <div className="flex flex-col md:min-h-0 md:border-l md:border-line">
            <div className="hidden items-center justify-between gap-4 border-b border-line px-8 py-4 md:flex">
              <span className="text-sm text-muted"><T v={p.category} /></span>
              <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm hover:border-lamp hover:text-lamp" onClick={() => ref.current?.close()}>
                <T v={{ en: "Close", id: "Tutup" }} />
              </button>
            </div>
            <div className="p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain md:p-8">
              <p className="mb-3 text-sm text-muted md:hidden"><T v={p.category} /></p>
              <h3 id={`p-${index}`} className="font-display text-4xl leading-none text-balance md:text-5xl">
                <span translate="no">{p.title}</span>
              </h3>
              <p className="mt-6 max-w-[65ch] text-muted"><T v={p.description} /></p>

              <dl className="mt-8 grid gap-6 text-sm">
                {(
                  [
                    [{ en: "Problem", id: "Masalah" }, p.problem],
                    [{ en: "Solution", id: "Solusi" }, p.solution],
                    [{ en: "My contribution", id: "Kontribusi saya" }, p.contribution],
                    [{ en: "Challenges", id: "Tantangan" }, p.challenges],
                  ] as [L, L | ""][]
                )
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k.en}>
                      <dt className="text-xs text-lamp"><T v={k} /></dt>
                      <dd className="mt-1"><T v={v} /></dd>
                    </div>
                  ))}
                <div>
                  <dt className="text-xs text-lamp"><T v={{ en: "Features", id: "Fitur" }} /></dt>
                  <dd className="mt-1">
                    <ul className="list-disc pl-4 marker:text-lamp-dim">
                      {p.features.map((f) => (
                        <li key={f.en}><T v={f} /></li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-lamp"><T v={{ en: "Built with", id: "Dibangun dengan" }} /></dt>
                  <dd className="mt-2 flex flex-wrap gap-2" translate="no">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-xs">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {(p.repo || p.live) && (
                <p className="mt-8 flex gap-6 pb-2 text-sm">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-lamp hover:text-lamp">
                      Repository<span className="sr-only"><T v={{ en: " (opens in new tab)", id: " (buka di tab baru)" }} /></span>
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-lamp hover:text-lamp">
                      <T v={{ en: "Live site", id: "Lihat situs" }} /><span className="sr-only"><T v={{ en: " (opens in new tab)", id: " (buka di tab baru)" }} /></span>
                    </a>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
