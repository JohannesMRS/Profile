import type Lenis from "lenis";

/** Set by MotionProvider; null under reduced motion (native scroll). */
export const motionRef: { lenis: Lenis | null } = { lenis: null };

let open = 0;

/**
 * Freeze the page behind a modal. Lenis listens to wheel/touch on the whole
 * window, so it must be stopped or it keeps scrolling the page behind.
 * Dialogs also carry data-lenis-prevent so their own content scrolls natively.
 */
export function lockScroll() {
  if (open++ > 0) return;
  motionRef.lenis?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  if (open === 0 || --open > 0) return;
  document.documentElement.style.overflow = "";
  motionRef.lenis?.start();
}

/** showModal + lock; the dialog's close event must call unlockScroll. */
export function openDialog(el: HTMLDialogElement | null) {
  if (!el || el.open) return;
  el.showModal();
  lockScroll();
}
