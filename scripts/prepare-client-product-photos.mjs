/**
 * Prepares the product photos the client sent separately (not from the docx), copied to
 * _source/product-client/ with their original names (the files were PNGs despite the
 * .jpg/.jpeg in the names the client gave).
 *
 *   node scripts/prepare-client-product-photos.mjs
 *
 * Caps the longest side at 1200 px (never upscales) and saves WebP at quality 80 to
 * public/images/products/<name>.webp. The sources are fully opaque; any alpha is flattened
 * onto #F6F9F5. The site shows them with object-contain on the #F6F9F5 background.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "_source/product-client";
const OUT = "public/images/products";
const MAX = 1200; // longest side, px
const QUALITY = 80;

const PHOTOS = [
  { name: "zero-leakage-filter-press-cloth", file: "filter-press-cloth.png" },
  { name: "hdpe-filter-cloth", file: "hdpe-filter-cloth.png" },
  { name: "bolting-cloth", file: "nylon-bolting-cloth.png" },
];

fs.mkdirSync(OUT, { recursive: true });

for (const p of PHOTOS) {
  const input = path.join(SRC, p.file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${p.name}: ${input} not found`);
    continue;
  }
  const out = path.join(OUT, `${p.name}.webp`);
  await sharp(input)
    .rotate()
    .flatten({ background: "#F6F9F5" })
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out);
  const m = await sharp(out).metadata();
  console.log(`${p.name}.webp  ← ${p.file}  (${m.width}×${m.height}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
