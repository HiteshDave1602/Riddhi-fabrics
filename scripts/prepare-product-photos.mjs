/**
 * Prepares the product photos (brief §13.1) for the website: trims the empty
 * transparent margin, resizes and saves WebP (alpha kept) to
 * public/images/products/<base-name>.webp. The site shows them with
 * object-contain on the #F6F9F5 off-white card background.
 *
 *   node scripts/prepare-product-photos.mjs
 *
 * Source: _source/product-originals/ (transparent PNG cut-outs from the client).
 * To change a photo, edit PHOTOS below and re-run, then rebuild.
 * Base names must match docs/IMAGES.md / data/products.ts.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "_source/product-originals";
const OUT = "public/images/products";
const MAX = 1200; // longest side, px

const PHOTOS = [
  { name: "01-nutsche-filter-bags", file: "upload-01.png" }, // round stitched vessel cloth
  { name: "02-pp-nylon-filter-bags-1", file: "upload-08.png" }, // felt and mesh liquid bags with rings
  { name: "05-fbd-bags", file: "upload-05.png" }, // multi-finger FBD bag with drawstring
  { name: "08-glass-fiber-filter-bags", file: "upload-04.png" }, // yellow glass-fiber pocket filter
  { name: "13-lint-free-cloths", file: "upload-07.png" }, // two lint-free rolls
  { name: "14-filter-press-cloth", file: "upload-09.png" }, // cloth with centre feed + corner holes
  { name: "27-bottom-discharge-centrifuge-bags", file: "upload-06.png" }, // bag with centre hub cone
  // Not used for a product (no matching product name):
  //   upload-02.png  woven monofilament swatches (cream / white / blue)
  //   upload-03.png  grey woven-pattern graphic
  //   upload-10.png  white non-woven / felt roll
];

fs.mkdirSync(OUT, { recursive: true });

for (const p of PHOTOS) {
  const input = path.join(SRC, p.file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${p.name}: ${input} not found`);
    continue;
  }
  // Trim fully transparent margins (soft glows are kept), then cap the size.
  const trimmed = await sharp(input).trim({ threshold: 10 }).toBuffer();
  await sharp(trimmed)
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(path.join(OUT, `${p.name}.webp`));
  const m = await sharp(path.join(OUT, `${p.name}.webp`)).metadata();
  console.log(`${p.name}.webp  ← ${p.file}  (${m.width}×${m.height})`);
}
