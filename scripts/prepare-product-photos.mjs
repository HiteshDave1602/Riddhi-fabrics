/**
 * Prepares the product photos (brief §13.1) for the website: puts each transparent cut-out
 * on the shared 1200×900 product canvas (scripts/lib/product-canvas.mjs) and saves
 * public/images/products/<base-name>.webp.
 *
 *   node scripts/prepare-product-photos.mjs
 *
 * Source: _source/product-originals/ (transparent PNG cut-outs from the client).
 * To change a photo, edit PHOTOS below and re-run, then rebuild.
 * Base names must match docs/IMAGES.md / data/products.ts.
 */
import fs from "node:fs";
import path from "node:path";
import { saveProductPhoto } from "./lib/product-canvas.mjs";

const SRC = "_source/product-originals";
const OUT = "public/images/products";

const PHOTOS = [
  { name: "02-pp-nylon-filter-bags-1", file: "upload-08.png" }, // felt and mesh liquid bags with rings
  // 14 (filter press cloth) now comes from the client's "products image" PDF:
  //   see scripts/prepare-client-product-photos.mjs. upload-09.png is no longer used.
  // 13 (lint-free cloths) now comes from the client's photo: see scripts/prepare-client-product-photos.mjs.
  // 01, 05, 08 and 27 now come from the docx: see scripts/prepare-docx-product-photos.mjs.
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
  const kind = await saveProductPhoto(fs.readFileSync(input), path.join(OUT, `${p.name}.webp`));
  console.log(`${p.name}.webp  ← ${p.file}  (${kind})`);
}
