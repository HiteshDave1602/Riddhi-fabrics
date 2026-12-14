/**
 * Makes the square Allied Products category card from the client's studio shot of a PP spun
 * cartridge on a white background (_source/product-client/allied-products-white.png,
 * 1536×1024, sent in chat 2026-12-14).
 *
 *   node scripts/prepare-allied-card.mjs
 *
 * The photo runs off its own bottom-left corner (the cartridge is cut by the left and bottom
 * edges), so padding every side would leave hard cut lines inside the card. Instead the
 * canvas is extended ONLY at the top, with the photo's own background colour, to reach 1:1.
 * The cartridge still leaves the card through its bottom-left corner. Nothing is cropped.
 *
 * The background colour is measured from the photo's outer band and printed. The card's frame
 * (data/categories.ts → cardFrame) must use exactly the same colour, so the image edges and
 * the frame are one surface.
 */
import sharp from "sharp";
import fs from "node:fs";

const SRC = "_source/product-client/allied-products-white.png";
const OUT = "public/images/products/allied-products-card-square.webp";
const SIZE = 1200;

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// Most common exact colour in the outer 10 px band = the background (the cartridge's texture
// varies pixel to pixel, so it never wins the count).
const counts = new Map();
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (x > 9 && x < W - 10 && y > 9 && y < H - 10) continue;
    const i = (y * W + x) * 3;
    const key = `${data[i]},${data[i + 1]},${data[i + 2]}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
}
const [r, g, b] = [...counts].sort((a, b) => b[1] - a[1])[0][0].split(",").map(Number);
const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;

// The photo is wider than tall: add the missing height on top only (see above).
// Two pipelines: sharp always resizes before it extends, whatever order the calls are chained in.
const top = Math.max(0, W - H);
const extended = await sharp(SRC).removeAlpha().extend({ top, background: { r, g, b } }).toBuffer();
const square = await sharp(extended).resize(SIZE, SIZE).webp({ quality: 85 }).toFile(OUT);

console.log(`${OUT}  ${square.width}×${square.height}, ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
console.log(`background ${hex} (rgb ${r}, ${g}, ${b}) - use this as the card frame colour`);
