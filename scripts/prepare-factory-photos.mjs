/**
 * Prepares the factory / stitching photos (brief §13.2) for the website:
 * crops each one to the shape of its slot around the subject, applies a light,
 * consistent grade (levels + slight desaturation), resizes and saves WebP to
 * public/images/factory/<slot>.webp.
 *
 *   node scripts/prepare-factory-photos.mjs
 *
 * Source: _source/factory-originals/ (the client's Drive folder; HEIC already converted).
 * To change a photo, edit SLOTS below and re-run, then rebuild.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "_source/factory-originals";
const OUT = "public/images/factory";

/** ratio = output width / height; fx, fy = focus point (0–1) the crop is centred on. */
const SLOTS = [
  { slot: "hero", file: "factory-16.jpeg", ratio: 16 / 9, fx: 0.5, fy: 0.5, width: 2400 }, // wide shot of the cutting floor
  { slot: "why-riddhi", file: "factory-08.jpeg", ratio: 1, fx: 0.5, fy: 0.5, width: 1400 }, // stitching close-up
  { slot: "process-cutting-laser", file: "factory-17.jpg", ratio: 3 / 2, fx: 0.55, fy: 0.5, width: 1200 },
  { slot: "process-stitching-seam", file: "factory-18.jpg", ratio: 3 / 2, fx: 0.45, fy: 0.5, width: 1200 },
  { slot: "gallery-1", file: "factory-01.jpg", ratio: 4 / 3, fx: 0.5, fy: 0.58, width: 1600 }, // unit building
  { slot: "gallery-2", file: "factory-03.jpeg", ratio: 4 / 3, fx: 0.5, fy: 0.45, width: 1000 },
  { slot: "gallery-3", file: "factory-05.jpeg", ratio: 4 / 3, fx: 0.5, fy: 0.3, width: 1000 },
  { slot: "gallery-4", file: "factory-12.jpeg", ratio: 4 / 3, fx: 0.45, fy: 0.45, width: 1000 },
  { slot: "gallery-5", file: "factory-15.jpeg", ratio: 4 / 3, fx: 0.5, fy: 0.42, width: 1000 },
  { slot: "gallery-laser-cutting", file: "factory-17.jpg", ratio: 8 / 3, fx: 0.5, fy: 0.55, width: 1800 }, // wide tile
  { slot: "gallery-cutting-table", file: "factory-13.jpeg", ratio: 8 / 3, fx: 0.5, fy: 0.45, width: 1800 }, // wide tile
];
// When you swap a photo, give its slot a new name (and update lib/images.ts) so caches
// can't keep showing the old picture under the old URL.

// Optional: pass slot names to redo only those, e.g. `node scripts/prepare-factory-photos.mjs gallery-laser-cutting`
const only = process.argv.slice(2);

fs.mkdirSync(OUT, { recursive: true });

for (const s of SLOTS) {
  if (only.length && !only.includes(s.slot)) continue;
  const input = path.join(SRC, s.file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${s.slot}: ${input} not found`);
    continue;
  }
  // Apply EXIF orientation first so width/height are the visual ones.
  const upright = await sharp(input).rotate().toBuffer();
  const { width: W, height: H } = await sharp(upright).metadata();

  let cw = W, ch = Math.round(W / s.ratio);
  if (ch > H) {
    ch = H;
    cw = Math.round(H * s.ratio);
  }
  const left = Math.min(Math.max(0, Math.round(s.fx * W - cw / 2)), W - cw);
  const top = Math.min(Math.max(0, Math.round(s.fy * H - ch / 2)), H - ch);

  await sharp(upright)
    .extract({ left, top, width: cw, height: ch })
    .resize({ width: Math.min(s.width, cw) })
    .normalise({ lower: 1, upper: 99.5 }) // gentle levels / white balance
    .linear([1.03, 1.0, 0.95], [2, 0, -2]) // slight warmth: offsets the cool cast of the factory lighting
    .modulate({ brightness: 1.02, saturation: 1.0 }) // light, consistent grade
    .webp({ quality: 80 })
    .toFile(path.join(OUT, `${s.slot}.webp`));
  console.log(`${s.slot}.webp  ← ${s.file}`);
}
