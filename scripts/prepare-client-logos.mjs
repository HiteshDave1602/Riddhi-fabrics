/**
 * Prepares the client logos for the home page "Our Clients" section:
 * flattens onto white, turns the near-uniform background (white, light grey,
 * light blue) into pure white, trims the empty margin, resizes to a common
 * height and saves WebP to public/images/clients/<slug>.webp.
 *
 *   node scripts/prepare-client-logos.mjs
 *
 * Source: _source/client-logos/ (as supplied by the client, 2026-12-10).
 * The display order and names live in data/clients.ts.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "_source/client-logos";
const OUT = "public/images/clients";
const HEIGHT = 160; // output height in px (cards show them at ~56–64px, so 2.5x for retina)
const MAX_WIDTH = 520;

/** inset = px to cut off each edge first (Pidilite's source has a thin grey frame). */
const EXTRA = { pidilite: { inset: 6 } };

fs.mkdirSync(OUT, { recursive: true });

for (const file of fs.readdirSync(SRC)) {
  const slug = path.parse(file).name;
  const input = path.join(SRC, file);
  const opts = EXTRA[slug] ?? {};

  let img = sharp(input, { density: 300 }).flatten({ background: "#ffffff" });
  if (opts.inset) {
    const m = await sharp(input).metadata();
    img = img.extract({ left: opts.inset, top: opts.inset, width: m.width - 2 * opts.inset, height: m.height - 2 * opts.inset });
  }

  // Raw RGB so we can whiten the background colour sampled from the corner.
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bg = [data[0], data[1], data[2]];
  const isLightBg = bg.every((c) => c > 215);
  if (isLightBg) {
    const tol = 18;
    for (let i = 0; i < data.length; i += 3) {
      if (Math.abs(data[i] - bg[0]) <= tol && Math.abs(data[i + 1] - bg[1]) <= tol && Math.abs(data[i + 2] - bg[2]) <= tol) {
        data[i] = data[i + 1] = data[i + 2] = 255;
      }
    }
  }

  const trimmed = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
    .trim({ background: "#ffffff", threshold: 12 })
    .png()
    .toBuffer();

  const out = path.join(OUT, `${slug}.webp`);
  const res = await sharp(trimmed)
    .resize({ height: HEIGHT, width: MAX_WIDTH, fit: "inside", withoutEnlargement: false })
    .extend({ top: 4, bottom: 4, left: 4, right: 4, background: "#ffffff" })
    .webp({ quality: 88 })
    .toFile(out);
  console.log(`${slug}: ${res.width}x${res.height}${isLightBg ? ` (bg rgb(${bg.join(",")}) whitened)` : ""}`);
}
