"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV, type SectionId } from "@/lib/data";
import { setLang, useLang } from "@/lib/i18n";
import { measureSections } from "@/lib/scroll-store";
import T from "./ui/T";

/** EN / ID switch. The active language is marked by CSS on <html lang>, so it is right before hydration. */
function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const next = lang === "id" ? "en" : "id";
  return (
    <button
      type="button"
      onClick={() => {
        setLang(next);
        // Copy length changes section heights: re-measure the camera stops and scroll triggers.
        requestAnimationFrame(() => {
          measureSections();
          ScrollTrigger.refresh();
        });
      }}
      aria-label={next === "id" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
      className={`inline-flex min-h-11 items-center gap-1.5 px-2 text-xs text-muted hover:text-fg ${className}`}
    >
      <span className="[:root:not(:lang(id))_&]:text-fg">EN</span>
      <span aria-hidden="true">/</span>
      <span className="[:root:lang(id)_&]:text-fg">ID</span>
    </button>
  );
}

export default function Nav() {
  const [active, setActive] = useState<SectionId>("home");
  const [open, setOpen] = useState(false);
  const lang = useLang();

  // Active section: the one crossing the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const n of NAV) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const index = NAV.findIndex((n) => n.id === active);

  return (
    <>
    {/* Top fade so content scrolling under the transparent bar stays out of the way. */}
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-bg via-bg/80 to-transparent" />
    <header className="site-header fixed inset-x-0 top-0 z-40 mix-blend-difference text-fg">
      <div className="flex items-center justify-between px-5 md:px-10 h-16">
        <a href="#home" className="inline-flex min-h-11 items-center text-xs">
          JMRS<span className="text-lamp">.</span>
        </a>

        <nav aria-label={lang === "id" ? "Utama" : "Main"} className="hidden lg:block">
          <ul className="flex gap-6 text-xs">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "location" : undefined}
                  className="relative py-2 text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg aria-[current]:text-fg"
                >
                  <T v={n.label} />
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-lamp transition-transform duration-500 ease-[var(--ease-out)] ${active === n.id ? "scale-x-100" : "scale-x-0"}`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden lg:block text-xs tabular-nums text-muted" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(NAV.length).padStart(2, "0")}
          </span>
          <LangSwitch />

        <button
          type="button"
          className="lg:hidden text-xs min-h-11 px-2 -mr-2"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <T v={{ en: "Close", id: "Tutup" }} /> : "Menu"}
        </button>
        </div>
      </div>
    </header>

      {/* Mobile overlay: outside the header so it is not blended */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="lg:hidden fixed inset-0 z-30 bg-bg px-5 pt-24 pb-8 overflow-y-auto"
      >
        <ol className="space-y-1">
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === n.id ? "location" : undefined}
                className="flex items-baseline gap-4 py-2 font-display text-5xl italic aria-[current]:text-lamp"
              >
                <span className="font-mono not-italic text-xs text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <T v={n.label} />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
