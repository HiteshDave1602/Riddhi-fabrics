/**
 * Prepares the product photos taken from the client's "Product and Description.docx"
 * (word/media/imageN.*, copied to _source/product-docx/). Each photo is tied to the
 * docx heading it sits under, and is used only where that heading is the same product
 * name as on the website (case, plural, "&"/"and" and spacing ignored).
 *
 *   node scripts/prepare-docx-product-photos.mjs
 *
 * Crops off screenshot card edges where noted, then puts each photo on the shared 1200×900
 * product canvas (scripts/lib/product-canvas.mjs) and saves public/images/products/<name>.webp.
 *
 * Not used (watermark, text overlay, collage or screenshot): image6 (Dust Collector),
 * image9 (Pulverizer Balloon), image12 (PP Pleated), image17 + image18 (Candle),
 * image21 (Peeler), image29 (Sparkler 2nd).
 * Not used (docx heading isn't a website product name): image2 + image3, image4,
 * image7, image13, image14 + image15, image25 + image26.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { saveProductPhoto } from "./lib/product-canvas.mjs";

const SRC = "_source/product-docx";
const OUT = "public/images/products";

const PHOTOS = [
  // Rounded screenshot frame on white: cut inside the corners.
  // 01 (Nutsche) now comes from the client's white studio shot: prepare-client-product-photos.mjs (2026-12-14)
  // Card border on the right and bottom: cut it off, then trim the white margin.
  // 05 (FBD) now comes from the client's photo sent in chat: prepare-client-product-photos.mjs (2026-12-14)
  // A 500×302 shelf photo: the bags run off both sides and there is no plain background, so it
  // is cut to 4:3 (about 10% off each side) and drawn edge to edge (lib/images.ts → fullBleedImages).
  { name: "08-glass-fiber-filter-bags-fill", file: "image8.png", crop: { left: 48, top: 0, width: 403, height: 302 } },
  // A 500×281 video still with the machine cut off on every side and no plain background, so it
  // is cut to 4:3 around the drum (losing 12% of the width at the left and 13% at the right) and
  // drawn edge to edge (lib/images.ts → fullBleedImages), like the Top Discharge photo (2026-12-14).
  { name: "10-rvdf-bags-fill", file: "image10.png", crop: { left: 40, top: 0, width: 375, height: 281 } },
  { name: "11-sparkler-filter-pads-1", file: "image11.jpg" },
  // 16 (Leaf) now comes from the client's white studio shot: prepare-client-product-photos.mjs (2026-12-14)
  { name: "19-pp-woven-cartridge-filters-1", file: "image19.jpeg" },
  // Whole cartridges on white: shown first for PP Woven, on pure white to match the Allied frame.
  { name: "20-pp-woven-cartridge-filters-2-white", file: "image20.jpg", background: "white" },
  // 22 (Jet Mill) now comes from the client's white studio shot: prepare-client-product-photos.mjs (2026-12-14)
  // 23 (RCVD) now comes from the client's white studio shot: prepare-client-product-photos.mjs (2026-12-14)
  // 24 (RVD) now comes from the client's white studio shot: prepare-client-product-photos.mjs (2026-12-14)
  // 27 (Bottom Discharge) now comes from the client's white studio shot: prepare-client-product-photos.mjs (2026-12-14)
  // The bag is cut out of its blue-grey wall (scripts/remove-background.py → image28-cutout.png),
  // so it sits on the product background with no inner box (2026-12-14).
  { name: "28-membrane-filter-bags-cutout", file: "image28-cutout.png" },
];

fs.mkdirSync(OUT, { recursive: true });

for (const p of PHOTOS) {
  const input = path.join(SRC, p.file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${p.name}: ${input} not found`);
    continue;
  }
  let buf = await sharp(input).rotate().toBuffer();
  if (p.crop) buf = await sharp(buf).extract(p.crop).toBuffer();
  if (p.trim) buf = await sharp(buf).trim({ background: "#ffffff", threshold: 12 }).toBuffer();
  const out = path.join(OUT, `${p.name}.webp`);
  const kind = await saveProductPhoto(buf, out, { background: p.background });
  console.log(`${p.name}.webp  ← ${p.file}  (${kind}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
