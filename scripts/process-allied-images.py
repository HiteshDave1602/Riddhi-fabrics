"""
Allied Products photos: background removal + white 1600x1600 canvas.

Only touches the 5 Allied Products (PP Pleated / PP Woven Cartridge Filters, Lint-Free
Cloths, HDPE Filter Cloth, Bolting Cloth). Never overwrites an existing file in
public/images/products/: a replaced photo gets a NEW file name (cache-busting), and the
data entry in data/products.ts is pointed at it by hand.

Setup (free, offline after the first model download):
    python -m venv .venv-images
    .venv-images/Scripts/python -m pip install "rembg[cpu]" onnxruntime pillow pillow-heif
Run:
    .venv-images/Scripts/python scripts/process-allied-images.py

Inputs:  raw-images/allied/   (copies of the originals found on this PC)
Outputs: public/images/products/<out>.webp           (the chosen version, WebP q85)
         processed-images/allied/<out>-cutout.png     (rembg cut-out on white)
         processed-images/allied/<out>-flatten.webp   (alternative: original, near-white bg -> #FFFFFF)
         processed-images/allied/backup-<old>.webp    (copy of the photo the new one supersedes)
         processed-images/allied/contact-sheet.png    (ORIGINAL left, CLEANED right)

Rules: images under 600 px on the longest side are skipped; under 1200 px they are upscaled
with Lanczos + a mild unsharp mask. Images with watermarks, labels, text overlays, collages
or screenshots are skipped (listed in SKIPPED below); watermarks are never removed or hidden.
"""

from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

try:
    from pillow_heif import register_heif_opener

    register_heif_opener()
except ImportError:  # HEIC support is optional
    pass

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "raw-images" / "allied"
OUT_PUBLIC = ROOT / "public" / "images" / "products"
OUT_WORK = ROOT / "processed-images" / "allied"

CANVAS = 1600
PADDING = 0.08
MIN_SIDE = 600
UPSCALE_BELOW = 1200
WEBP_QUALITY = 85

# choice: "cutout" (rembg) or "flatten" (original, near-white bg flattened; no cut-out).
# Chosen after inspecting both versions on the contact sheet.
JOBS = [
    {
        "product": "PP Pleated Cartridge Filters",
        "src": "White Pleated Filter Collection.png",
        "out": "12-pp-pleated-cartridge-filters",  # name the data entry already expects; no file existed
        "replaces": None,
        "choice": "cutout",
    },
    {
        "product": "HDPE Filter Cloth",
        "src": "hdpe-filter-cloth_docs-downloads.png",
        "out": "hdpe-filter-cloth-white",
        "replaces": "hdpe-filter-cloth",
        # Full-bleed close-up of mesh: there is no background to cut away, and rembg would
        # chew the open weave. Show the whole photo on the white canvas instead.
        "choice": "flatten",
    },
    {
        "product": "Bolting Cloth",
        "src": "nylon-bolting-cloth_docs-downloads.png",
        "out": "bolting-cloth-white",
        "replaces": "bolting-cloth",
        "choice": "cutout",
    },
]

# Found but not used. Reason is shown in the report.
SKIPPED = [
    ("Lint-Free Cloths", "lint-free-cloths_source.png", "under 600 px (300x300)"),
    ("PP Woven Cartridge Filters", "pp-woven-cartridge-1_docx-image19.jpeg", "under 600 px (550x550)"),
    ("PP Woven Cartridge Filters", "pp-woven-cartridge-2_docx-image20.jpg", "under 600 px (500x500)"),
]


def is_tracked(path: Path) -> bool:
    """True for files committed to git, i.e. photos that existed before this script.
    Our own outputs (new names) are untracked, so re-running the script may replace them."""
    import subprocess

    r = subprocess.run(["git", "ls-files", "--error-unmatch", str(path)], cwd=ROOT, capture_output=True)
    return r.returncode == 0


def load(path: Path) -> Image.Image:
    im = Image.open(path)
    im = ImageOps.exif_transpose(im)
    return im.convert("RGBA")


def maybe_upscale(im: Image.Image) -> Image.Image:
    longest = max(im.size)
    if longest >= UPSCALE_BELOW:
        return im
    f = UPSCALE_BELOW / longest
    im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))


def on_white_canvas(rgba: Image.Image) -> Image.Image:
    """Crop to the opaque area, fit inside the padded box, centre on #FFFFFF."""
    bbox = rgba.getchannel("A").point(lambda a: 255 if a > 12 else 0).getbbox() or (0, 0, *rgba.size)
    rgba = rgba.crop(bbox)
    box = round(CANVAS * (1 - 2 * PADDING))
    f = min(box / rgba.width, box / rgba.height)
    rgba = rgba.resize((max(1, round(rgba.width * f)), max(1, round(rgba.height * f))), Image.LANCZOS)
    canvas = Image.new("RGB", (CANVAS, CANVAS), (255, 255, 255))
    canvas.paste(rgba, ((CANVAS - rgba.width) // 2, (CANVAS - rgba.height) // 2), rgba)
    return canvas


def cutout(im: Image.Image, session) -> Image.Image:
    from rembg import remove

    cut = remove(im, session=session, post_process_mask=True)
    return on_white_canvas(cut)


def flatten(im: Image.Image) -> Image.Image:
    """Keep the photo whole; push near-white background pixels (>=235 on every channel) to
    pure white with a soft ramp, so no hard edge appears. No cut-out."""
    rgb = Image.new("RGB", im.size, (255, 255, 255))
    rgb.paste(im, mask=im.getchannel("A"))
    lo, hi = 235, 250
    px = rgb.load()
    for y in range(rgb.height):
        for x in range(rgb.width):
            r, g, b = px[x, y]
            m = min(r, g, b)
            if m >= lo:
                t = min(1.0, (m - lo) / (hi - lo))
                px[x, y] = tuple(round(c + (255 - c) * t) for c in (r, g, b))
    return on_white_canvas(rgb.convert("RGBA"))


def font(size: int):
    for name in ("arialbd.ttf", "arial.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def contact_sheet(rows: list[tuple[str, Image.Image, Image.Image]], path: Path) -> None:
    cell, gap, head = 560, 24, 56
    w = gap + 2 * (cell + gap)
    h = gap + 44 + len(rows) * (head + cell + gap)
    sheet = Image.new("RGB", (w, h), (232, 236, 233))
    d = ImageDraw.Draw(sheet)
    d.text((gap, gap), "ORIGINAL", fill=(60, 60, 60), font=font(26))
    d.text((gap * 2 + cell, gap), "CLEANED", fill=(60, 60, 60), font=font(26))
    y = gap + 44
    for name, orig, clean in rows:
        d.text((gap, y + 12), name, fill=(6, 42, 21), font=font(30))
        y += head
        for i, im in enumerate((orig, clean)):
            x = gap + i * (cell + gap)
            frame = Image.new("RGB", (cell, cell), (255, 255, 255))
            t = im.convert("RGBA").copy()
            t.thumbnail((cell, cell), Image.LANCZOS)
            frame.paste(t, ((cell - t.width) // 2, (cell - t.height) // 2), t)
            sheet.paste(frame, (x, y))
            d.rectangle((x - 1, y - 1, x + cell, y + cell), outline=(180, 186, 182))
        y += cell + gap
    sheet.save(path)


def main() -> None:
    from rembg import new_session

    OUT_WORK.mkdir(parents=True, exist_ok=True)
    session = new_session("u2net")
    rows = []
    for job in JOBS:
        src = RAW / job["src"]
        im = load(src)
        if max(im.size) < MIN_SIDE:
            print(f"SKIP  {job['product']}: {src.name} is under {MIN_SIDE} px")
            continue
        im = maybe_upscale(im)

        cut = cutout(im, session)
        flat = flatten(im)
        cut.save(OUT_WORK / f"{job['out']}-cutout.png")
        flat.save(OUT_WORK / f"{job['out']}-flatten.webp", "WEBP", quality=WEBP_QUALITY, method=6)

        if job["replaces"]:
            old = OUT_PUBLIC / f"{job['replaces']}.webp"
            if old.exists():
                shutil.copy2(old, OUT_WORK / f"backup-{old.name}")

        dest = OUT_PUBLIC / f"{job['out']}.webp"
        if is_tracked(dest):
            raise SystemExit(f"Refusing to overwrite {dest}: it already exists in the repo; give the photo a new name.")
        final = cut if job["choice"] == "cutout" else flat
        final.save(dest, "WEBP", quality=WEBP_QUALITY, method=6)
        print(f"OK    {job['product']}: {src.name} -> {dest.relative_to(ROOT)} ({job['choice']})")
        rows.append((job["product"], load(src), final))

    for product, name, why in SKIPPED:
        print(f"SKIP  {product}: {name} ({why})")

    sheet = OUT_WORK / "contact-sheet.png"
    contact_sheet(rows, sheet)
    print(f"Contact sheet: {sheet}")


if __name__ == "__main__":
    main()
