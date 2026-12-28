import { useSyncExternalStore } from "react";

export type Lang = "en" | "id";
/** A piece of copy in both languages. Proper names and tech names stay plain strings. */
export type L = { en: string; id: string };
export type Text = string | L;

export const LANG_EVENT = "workshop:lang";

export const tr = (t: Text, lang: Lang) => (typeof t === "string" ? t : t[lang]);

const read = (): Lang => (document.documentElement.lang === "id" ? "id" : "en");
const subscribe = (cb: () => void) => {
  addEventListener(LANG_EVENT, cb);
  return () => removeEventListener(LANG_EVENT, cb);
};

/**
 * Current language for attributes (alt, aria-label) that cannot hold two spans.
 * Visible copy uses <T> instead, which needs no JS and never flickers.
 * The server snapshot is "en"; the client corrects it right after hydration.
 */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "en");
}

export function setLang(lang: Lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem("lang", lang);
  } catch {}
  dispatchEvent(new Event(LANG_EVENT));
}
