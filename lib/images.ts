/**
 * Map an original asset path to its generated WebP variant
 * (see scripts/optimize-images.py).
 *   /assets/achievements/python/python.jpg -> /img/thumb/achievements/python/python.webp
 */
export function variant(src: string, size: "thumb" | "full") {
  if (!src.startsWith("/assets/")) return src;
  return src.replace("/assets/", `/img/${size}/`).replace(/\.(jpe?g|png)$/i, ".webp");
}
