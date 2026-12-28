"""Generate WebP derivatives for every gallery image in public/assets/.

  public/assets/<path>.jpg  ->  public/img/thumb/<path>.webp  (max 480px)
                            ->  public/img/full/<path>.webp   (max 1600px)

Originals are never modified. Re-run after adding photos:
    python3 scripts/optimize-images.py
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent / "public"
SRC = ROOT / "assets"
DIRS = ["organizations", "achievements", "Laundry", "POS", "bd", "sipades"]
SIZES = {"thumb": 480, "full": 1600}

for d in DIRS:
    for f in sorted((SRC / d).rglob("*")):
        if f.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
            continue
        rel = f.relative_to(SRC).with_suffix(".webp")
        im = None
        for name, size in SIZES.items():
            out = ROOT / "img" / name / rel
            if out.exists() and out.stat().st_mtime >= f.stat().st_mtime:
                continue
            if im is None:
                im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
            out.parent.mkdir(parents=True, exist_ok=True)
            copy = im.copy()
            copy.thumbnail((size, size))
            copy.save(out, "WEBP", quality=80)
            print(f"{out.relative_to(ROOT)}  {copy.size[0]}x{copy.size[1]}  {out.stat().st_size // 1024} KB")
