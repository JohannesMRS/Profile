import type { Text } from "@/lib/i18n";

/**
 * Renders copy in both languages; CSS keyed on <html lang> hides the other one.
 * Works in server and client components with no JS, so a reload never flickers.
 */
export default function T({ v }: { v: Text }) {
  if (typeof v === "string") return v;
  return (
    <>
      <span data-t="en" lang="en">{v.en}</span>
      <span data-t="id" lang="id">{v.id}</span>
    </>
  );
}
