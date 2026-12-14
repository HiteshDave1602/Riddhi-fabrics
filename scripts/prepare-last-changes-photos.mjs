/**
 * Prepares the photos from the client's "last Changes required on website" document (2026-12-14).
 * Its three embedded images are saved as _source/product-client/last-changes/image1–3.png
 * (the same files as word/media/image1–3.png in the .docx).
 *
 *   node scripts/prepare-last-changes-photos.mjs
 *
 * - image1 (680×460): Manual Centrifuge Bags; no longer used (replaced by the client's sharper shot,
 *   made by prepare-client-product-photos.mjs).
 * - image2 (1054×803): a screenshot of another site ("Pleated Dust Collection Bags"). Only the
 *   photos are used, cropped inside their card borders: top-left (three bags and a cage) is no
 *   longer used (replaced by the client's sharper shot), top-right is the second gallery photo. Bottom-left is skipped
 *   (grey background, cropped product).
 * - image3 (1378×467): two PP Pleated Cartridge photos. The left one (soft bluish-grey studio
 *   background) is padded to 4:3 by repeating its edge rows and shown edge to edge. The right
 *   one (black background) is not used: neither rembg nor a brightness mask gave a clean cut-out.
 *
 * These sources are small web images, so cut-outs are enlarged at most 1.5× (the canvas shrinks
 * instead) and saved at WebP quality 85.
 */
import sharp from "sharp";
import path from "node:path";
import { saveProductPhoto } from "./lib/product-canvas.mjs";

const SRC = "_source/product-client/last-changes";
const OUT = "public/images/products";
const QUALITY = 85;
const MAX_UPSCALE = 1.5;

const CUTOUTS = [
  // image1 (Manual Centrifuge Bags) was replaced by the client's sharper shot: prepare-client-product-photos.mjs (2026-12-14)
  // image2 top-left (bags and cage) was replaced by the client's sharper shot: prepare-client-product-photos.mjs (2026-12-14)
  { name: "06-dust-collector-bags-trio-white", file: "image2.png", crop: { left: 511, top: 130, width: 429, height: 285 } },
];

for (const p of CUTOUTS) {
  const buf = await sharp(path.join(SRC, p.file)).extract(p.crop).toBuffer();
  const out = path.join(OUT, `${p.name}.webp`);
  const kind = await saveProductPhoto(buf, out, { quality: QUALITY, maxUpscale: MAX_UPSCALE });
  const { width, height } = await sharp(out).metadata();
  console.log(`${p.name}.webp  ← ${p.file}  (${kind}, ${width}×${height})`);
}

// PP Pleated, left photo: 591×390 inside its card. Padded to 4:3 (591×443) by repeating the
// smooth top and bottom background rows, so the whole cartridge stays in frame; not enlarged.
{
  const name = "12-pp-pleated-cartridge-filters-soft";
  const crop = await sharp(path.join(SRC, "image3.png")).extract({ left: 44, top: 26, width: 591, height: 390 }).removeAlpha().toBuffer();
  const { width, height } = await sharp(crop).metadata();
  const extra = Math.round((width * 3) / 4) - height;
  const out = path.join(OUT, `${name}.webp`);
  await sharp(crop)
    .extend({ top: Math.floor(extra / 2), bottom: Math.ceil(extra / 2), extendWith: "copy" })
    .webp({ quality: QUALITY })
    .toFile(out);
  const m = await sharp(out).metadata();
  console.log(`${name}.webp  ← image3.png  (photo, padded to 4:3, ${m.width}×${m.height})`);
}
