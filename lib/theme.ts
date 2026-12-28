import { useSyncExternalStore } from "react";
import { themeState } from "./scroll-store";

export type Theme = "light" | "dark";
const EVENT = "workshop:theme";
const BG: Record<Theme, string> = { dark: "#0b0a09", light: "#f2ece2" };

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const subscribe = (cb: () => void) => {
  addEventListener(EVENT, cb);
  return () => removeEventListener(EVENT, cb);
};

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

/** Apply a theme. `save` = the visitor chose it, so it stops following the system. */
export function applyTheme(theme: Theme, save: boolean) {
  document.documentElement.dataset.theme = theme;
  themeState.target = theme === "light" ? 1 : 0;
  // Browser chrome follows the page, not only the system setting.
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => (m.content = BG[theme]));
  if (save) {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }
  dispatchEvent(new Event(EVENT));
}

/** While the visitor has not chosen, follow the system setting live. */
export function followSystemTheme() {
  // A saved choice can differ from the system: point the browser chrome at the page's theme.
  const now = read();
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => (m.content = BG[now]));
  const mq = matchMedia("(prefers-color-scheme: light)");
  const saved = () => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  };
  const onChange = () => !saved() && applyTheme(mq.matches ? "light" : "dark", false);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
