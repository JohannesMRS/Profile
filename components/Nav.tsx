"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV, type SectionId } from "@/lib/data";
import { setLang, useLang } from "@/lib/i18n";
import { applyTheme, followSystemTheme, useTheme } from "@/lib/theme";
import { measureSections } from "@/lib/scroll-store";
import T from "./ui/T";

const LANGS = [
  { code: "en", label: "EN", name: "English", on: "[:root:not(:lang(id))_&]:bg-fg [:root:not(:lang(id))_&]:text-bg" },
  { code: "id", label: "ID", name: "Bahasa Indonesia", on: "[:root:lang(id)_&]:bg-fg [:root:lang(id)_&]:text-bg" },
] as const;

/**
 * Language as a two-segment pill: the active language is filled, the other is a plain
 * option you can press. The fill is CSS on <html lang>, so it is right before hydration;
 * aria-pressed follows once React knows the language.
 */
function LangSwitch() {
  const lang = useLang();
  return (
    <div role="group" aria-label={lang === "id" ? "Bahasa" : "Language"} className="flex items-center gap-2">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
      </svg>
      <div className="flex rounded-full border border-line p-0.5">
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={lang === l.code}
            aria-label={`${l.label}, ${l.name}`}
            onClick={() => {
              if (lang === l.code) return;
              setLang(l.code);
              // Copy length changes section heights: re-measure the camera stops and scroll triggers.
              requestAnimationFrame(() => {
                measureSections();
                ScrollTrigger.refresh();
              });
            }}
            className={`min-h-11 min-w-11 rounded-full px-3 text-xs text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg ${l.on}`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Light mode toggle (a pressed/unpressed switch). Which icon shows is decided by CSS on
 * <html data-theme>, so it is right before hydration; aria-pressed follows after.
 */
function ThemeSwitch() {
  const lang = useLang();
  const theme = useTheme();
  useEffect(followSystemTheme, []);
  return (
    <button
      type="button"
      aria-pressed={theme === "light"}
      aria-label={lang === "id" ? "Mode terang" : "Light mode"}
      onClick={() => applyTheme(theme === "light" ? "dark" : "light", true)}
      className="inline-flex size-11 items-center justify-center text-muted hover:text-fg"
    >
      {/* moon: shown in light mode (switch back to night) */}
      <svg aria-hidden="true" viewBox="0 0 24 24" className="hidden size-4 [:root[data-theme=light]_&]:block" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      {/* sun: shown in dark mode */}
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 [:root[data-theme=light]_&]:hidden" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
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


  return (
    <>
    {/* Top fade so content scrolling under the transparent bar stays out of the way. */}
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-bg via-bg/80 to-transparent" />
    <header className="site-header fixed inset-x-0 top-0 z-40 mix-blend-difference text-fg">
      <div className="flex items-center justify-between px-5 md:px-10 h-16">
        <a href="#home" className="inline-flex min-h-11 items-center text-xs" translate="no">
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

        <div className="flex items-center gap-2 lg:gap-4">
          <LangSwitch />
          <ThemeSwitch />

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
