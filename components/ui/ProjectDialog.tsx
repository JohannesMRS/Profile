"use client";

import { useEffect, useRef } from "react";
import { OPEN_PROJECT, uiState } from "@/lib/scroll-store";
import type { Project } from "@/lib/data";
import { variant } from "@/lib/images";

/** A project row that opens its case study in a native <dialog>. */
export default function ProjectDialog({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLDialogElement>(null);
  const n = String(index + 1).padStart(2, "0");

  // Clicking the 3D monitor while it shows this project opens this dialog.
  useEffect(() => {
    const onOpen = (e: Event) => (e as CustomEvent<number>).detail === index && ref.current?.showModal();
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
        onClick={() => ref.current?.showModal()}
        onPointerEnter={show}
        onFocus={show}
        className="group grid w-full grid-cols-[3ch_1fr] md:grid-cols-[3ch_1fr_auto] items-baseline gap-x-6 gap-y-2 border-t border-line py-8 text-left"
      >
        <span className="text-xs text-muted tabular-nums">{n}</span>
        <span>
          <span className="block font-display text-[clamp(2rem,5vw,4rem)] leading-none tracking-[-0.02em] transition-[color,transform] duration-500 ease-[var(--ease-out)] group-hover:translate-x-3 group-hover:text-lamp">
            {p.title}
          </span>
          <span className="mt-3 block text-sm text-muted">{p.short}</span>
        </span>
        <span className="col-start-2 md:col-start-auto text-xs uppercase tracking-[0.12em] text-muted">
          {p.category} <span aria-hidden="true">↗</span>
        </span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={`p-${index}`}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-auto max-h-[90dvh] w-[min(960px,94vw)] overflow-y-auto bg-surface text-fg p-0 backdrop:bg-bg/85 backdrop:backdrop-blur-sm"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={variant(p.screenshot, "full")} alt={`Screenshot of ${p.title}`} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top bg-bg" />
        <div className="p-6 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-lamp">
                {n} · {p.category}
              </p>
              <h3 id={`p-${index}`} className="mt-2 font-display text-4xl md:text-5xl leading-none">
                {p.title}
              </h3>
            </div>
            <button type="button" className="min-h-11 px-3 text-xs uppercase tracking-[0.12em] hover:text-lamp" onClick={() => ref.current?.close()}>
              Close
            </button>
          </div>
          <p className="mt-6 max-w-[65ch] text-muted">{p.description}</p>

          <dl className="mt-8 grid gap-6 md:grid-cols-2 text-sm">
            {[
              ["Problem", p.problem],
              ["Solution", p.solution],
              ["My contribution", p.contribution],
              ...(p.challenges && p.challenges !== "-" ? [["Challenges", p.challenges]] : []),
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-[0.12em] text-muted">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-muted">Features</dt>
              <dd className="mt-1">
                <ul className="list-['—_'] pl-4">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-muted">Built with</dt>
              <dd className="mt-1">{p.tech.join(" / ")}</dd>
            </div>
          </dl>

          {(p.repo || p.live) && (
            <p className="mt-8 flex gap-6 text-sm">
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-lamp hover:text-lamp">
                  Repository ↗<span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-lamp hover:text-lamp">
                  Live site ↗<span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
