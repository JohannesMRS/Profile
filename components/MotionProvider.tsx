"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { measureSections, scrollState, updateSection } from "@/lib/scroll-store";

gsap.registerPlugin(ScrollTrigger);

// End state of the mask reveal. Negative inset so tall display glyphs
// (line-height < 1) are never cropped once revealed.
const OPEN = "inset(-50% -50% -50% -50%)";

/**
 * One place for all scroll-driven motion. Works on data attributes so the
 * sections stay server components:
 *   data-reveal            clip-path mask reveal when entering the viewport
 *   data-reveal-stagger    reveal direct children one after another
 *   data-speed="0.6"       parallax layer (1 = normal scroll, <1 = slower/behind)
 */
export default function MotionProvider() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollState.reducedMotion = reduced;

    measureSections();
    updateSection(scrollY);
    const ro = new ResizeObserver(() => {
      measureSections();
      updateSection(scrollY);
    });
    ro.observe(document.body);

    let lenis: Lenis | null = null;
    const onTick = (time: number) => lenis?.raf(time * 1000);

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", (l: Lenis) => {
        scrollState.progress = l.progress;
        scrollState.velocity = l.velocity;
        updateSection(l.scroll);
        ScrollTrigger.update();
      });
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    // Without Lenis (reduced motion) read native scroll instead.
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      scrollState.progress = max > 0 ? scrollY / max : 0;
      updateSection(scrollY);
    };
    if (reduced) {
      addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // In-page anchors go through Lenis so the jump is smooth and consistent.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.hash);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.6 });
      else target.scrollIntoView();
      history.replaceState(null, "", a.hash);
      (target as HTMLElement).focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduced) return; // CSS leaves everything visible

      // Hero plays on load, as an intro sequence, instead of waiting for scroll.
      gsap.to("#home [data-reveal]", {
        clipPath: OPEN,
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.12,
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>(":not(#home) > [data-reveal], section:not(#home) [data-reveal], footer [data-reveal]").forEach((el) => {
        if (el.closest("#home")) return;
        gsap.to(el, {
          clipPath: OPEN,
          y: 0,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        gsap.to(group.children, {
          clipPath: OPEN,
          y: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "1");
        const section = el.closest("section, footer") ?? el;
        gsap.fromTo(
          el,
          { y: () => (1 - speed) * -innerHeight * 0.5 },
          {
            y: () => (1 - speed) * innerHeight * 0.5,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
          },
        );
      });
    });

    return () => {
      ctx.revert();
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(onTick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
