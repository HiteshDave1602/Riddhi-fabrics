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
  { name: "zero-leakage-filter-press-cloth", file: "filter-press-cloth.png" },
  { name: "hdpe-filter-cloth", file: "hdpe-filter-cloth.png" },
  { name: "bolting-cloth", file: "nylon-bolting-cloth.png" },
  // Committed by hand earlier with no script; its original is kept here so it shares the canvas.
  { name: "15-butterfly-filter-press-cloth", file: "butterfly-filter-press-cloth.webp" },
  // From the client's "Changes Required on the Website" PDF (2026-12-10)
  { name: "sfd-dust-collector-bags", file: "sfd-dust-collector-bags.png" },
  { name: "13-lint-free-cloths", file: "lint-free-cloths.png" }, // blue cloth stack; replaces the two white rolls
  // From the client's "products image" PDF (2026-12-10): one photo per named product, extracted
  // as the original JPEGs (pdf-*.jpg). "Centrifuge bags" and "Dust collection" are category names,
  // so they also serve as those category cards.
  { name: "14-filter-press-cloth", file: "pdf-filter-press-cloth.jpg" },
  { name: "04-centrifuge-bags", file: "pdf-centrifuge-bags.jpg" },
  { name: "dust-collection", file: "pdf-dust-collection.jpg", inset: 3 }, // shave the thin grey frame line
  { name: "25-top-discharge-centrifuge-bags-1", file: "pdf-top-discharge-centrifuge-bags.jpg" },
  { name: "30-bag-lifting-centrifuge-bags", file: "pdf-bag-lifting-centrifuge-bags.jpg" },
  { name: "17-candle-filter-bags", file: "pdf-candle-filter-bags.jpg" },
  { name: "09-pulverizer-balloon-filter-bags", file: "pdf-pulverizer-balloon-filter-bags.jpg" },
  { name: "06-dust-collector-bags", file: "pdf-dust-collector-bags.jpg" },
  { name: "07-ptfe-filter-bags", file: "pdf-ptfe-filter-bags.jpg", clean: "teal-dots" },
  // Sent by the client in chat (2026-12-10): a wide 16:9 shot on a grey wall. Crop the sides
  // to the bag, then mirror the wall above and below to reach 4:3, so the whole bag stays in.
  { name: "21-peeler-centrifuge-bags", file: "peeler-centrifuge-bags.png", crop: { left: 60, top: 0, width: 1224, height: 756 }, extendTo43: true },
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
  const kind = await saveProductPhoto(buf, out);
  console.log(`${p.name}.webp  ← ${p.file}  (${kind}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
