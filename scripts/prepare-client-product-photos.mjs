/**
 * Prepares the product photos the client sent separately (not from the docx), copied to
 * _source/product-client/ with their original names (the files were PNGs despite the
 * .jpg/.jpeg in the names the client gave).
 *
 *   node scripts/prepare-client-product-photos.mjs
 *
 * Puts each photo on the shared 1200×900 product canvas (scripts/lib/product-canvas.mjs) and
 * saves public/images/products/<name>.webp.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { saveProductPhoto } from "./lib/product-canvas.mjs";

const SRC = "_source/product-client";
const OUT = "public/images/products";

const PHOTOS = [
  { name: "zero-leakage-filter-press-cloth-white", file: "zero-leakage-filter-press-cloth-white.png" }, // sent in chat 2026-12-14 (was filter-press-cloth.png)
  { name: "hdpe-filter-cloth", file: "hdpe-filter-cloth.png" },
  { name: "bolting-cloth", file: "nylon-bolting-cloth.png" },
  // Committed by hand earlier with no script; its original is kept here so it shares the canvas.
  { name: "15-butterfly-filter-press-cloth-white", file: "butterfly-filter-press-cloth-white.png" }, // white studio shot sent in chat 2026-12-14 (was butterfly-filter-press-cloth.webp)
  // From the client's "Changes Required on the Website" PDF (2026-12-10)
  { name: "sfd-dust-collector-bags", file: "sfd-dust-collector-bags.png" },
  // Blue cloth stack (300×300, the only lint-free photo), on pure white to match the Allied frame.
  // A new name: the old 13-lint-free-cloths name was reused for this photo, so caches kept the old rolls.
  { name: "13-lint-free-cloths-white", file: "lint-free-cloths.png", background: "white" },
  // HDPE: a full-frame close-up of mesh with no plain background: cut to 4:3 and drawn edge to edge.
  { name: "hdpe-filter-cloth-fill", file: "hdpe-filter-cloth-docs.png", crop: { left: 0, top: 119, width: 1200, height: 900 } },
  // From the client's "products image" PDF (2026-12-10): one photo per named product, extracted
  // as the original JPEGs (pdf-*.jpg). "Centrifuge bags" and "Dust collection" are category names,
  // so they also serve as those category cards.
  // Replaced 2026-12-14 by the client's white studio shot sent in chat (was pdf-filter-press-cloth.jpg).
  { name: "14-filter-press-cloth-white", file: "filter-press-cloth-white.png" },
  { name: "04-centrifuge-bags-white", file: "centrifuge-bags-white.png" }, // white studio shot sent in chat 2026-12-14 (was pdf-centrifuge-bags.jpg)
  { name: "dust-collection-white", file: "dust-collection-white.png" }, // sent in chat 2026-12-14 (was pdf-dust-collection.jpg)
  // Liquid Filtration category card, sent by the client in chat (2026-12-14)
  { name: "liquid-filtration-white", file: "liquid-filtration-white.png" },
  // Nutsche Filter Bags: the client sent the same photo again for this product (2026-12-14)
  { name: "01-nutsche-filter-bags-white", file: "liquid-filtration-white.png" },
  // Dryer & Mill Bags category card, sent by the client in chat (2026-12-14)
  { name: "dryer-mill-bags-white", file: "dryer-mill-bags-white.png" },
  // The client photo is a 600×600 close-up with the machine cut off on all four sides, so it can't
  // sit on a plain background without hard edges. The user chose (2026-12-14) to show it as a full
  // 4:3 photo filling the frame: 75 px trimmed from the top and bottom; the bag stays fully in view.
  // Rendered edge to edge (lib/images.ts → fullBleedImages).
  { name: "25-top-discharge-centrifuge-bags-fill", file: "pdf-top-discharge-centrifuge-bags.jpg", crop: { left: 0, top: 75, width: 600, height: 450 } },
  // Sharper client shot sent in chat 2026-12-14 (replaced pdf-bag-lifting-centrifuge-bags.jpg, 632×428)
  { name: "30-bag-lifting-centrifuge-bags-white", file: "bag-lifting-centrifuge-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced pdf-candle-filter-bags.jpg)
  { name: "17-candle-filter-bags-white", file: "candle-filter-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced the docx photo image16.jpeg)
  { name: "16-leaf-filter-bags-white", file: "leaf-filter-bags-white.png" },
  // FBD Bags: photo sent in chat 2026-12-14 (replaced docx image5.png); shave its thin grey frame line
  { name: "05-fbd-bags-new", file: "fbd-bags-new.jpg", inset: 8 },
  // RVD Filter Bags: white studio shot sent in chat 2026-12-14 (replaced docx image24.png)
  { name: "24-rvd-filter-bags-white", file: "rvd-filter-bags-white.png" },
  // Jet Mill Filter Bags: white studio shot sent in chat 2026-12-14 (replaced docx image22.png)
  { name: "22-jet-mill-filter-bags-white", file: "jet-mill-filter-bags-white.png" },
  // RCVD Filter Bags: white studio shot sent in chat 2026-12-14 (replaced docx image23.jpeg)
  { name: "23-rcvd-filter-bags-white", file: "rcvd-filter-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced pdf-pulverizer-balloon-filter-bags.jpg)
  { name: "09-pulverizer-balloon-filter-bags-white", file: "pulverizer-balloon-filter-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced pdf-dust-collector-bags.jpg, 554 px)
  { name: "06-dust-collector-bags-white", file: "dust-collector-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced pdf-ptfe-filter-bags.jpg, 554 px)
  { name: "07-ptfe-filter-bags-white", file: "ptfe-filter-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced the earlier grey-wall photo, peeler-centrifuge-bags.png)
  { name: "21-peeler-centrifuge-bags-white", file: "peeler-centrifuge-bags-white.png" },
  // White studio shot sent in chat 2026-12-14 (replaced the docx photo, image27.jpeg)
  { name: "27-bottom-discharge-centrifuge-bags-white", file: "bottom-discharge-centrifuge-bags-white.png" },
];

/** Whitens the faint teal halftone dots behind the PTFE bag (the bag and ring are neutral grey). */
async function removeTealDots(input) {
  const { data, info } = await sharp(input).rotate().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const teal = (g + b) / 2 - r > 3 && r > 120;
    if (teal || Math.min(r, g, b) > 232) data[i] = data[i + 1] = data[i + 2] = 255;
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toBuffer();
}

fs.mkdirSync(OUT, { recursive: true });

for (const p of PHOTOS) {
  const input = path.join(SRC, p.file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${p.name}: ${input} not found`);
    continue;
  }
  const out = path.join(OUT, `${p.name}.webp`);
  let buf = p.clean === "teal-dots" ? await removeTealDots(input) : fs.readFileSync(input);
  if (p.crop) buf = await sharp(buf).extract(p.crop).toBuffer();
  if (p.extendTo43) {
    const { width, height } = await sharp(buf).metadata();
    const extra = Math.max(0, Math.round((width * 3) / 4) - height);
    buf = await sharp(buf)
      .extend({ top: Math.floor(extra / 2), bottom: Math.ceil(extra / 2), extendWith: "mirror" })
      .toBuffer();
  }
  if (p.inset) {
    const { width, height } = await sharp(buf).metadata();
    buf = await sharp(buf)
      .extract({ left: p.inset, top: p.inset, width: width - 2 * p.inset, height: height - 2 * p.inset })
      .toBuffer();
  }
  const kind = await saveProductPhoto(buf, out, { background: p.background });
  console.log(`${p.name}.webp  ← ${p.file}  (${kind}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
