/**
 * Scans /public/images/{products,factory,stock,people} and writes
 * data/generated/image-manifest.json, which <SmartImage> reads at build time.
 *
 * Runs automatically before `npm run dev` and `npm run build`.
 * To add or replace a photo: drop the file in the right folder using the
 * expected base name (see each folder's README.md) and rebuild.
 *
 * Any file with "REPLACE" in its name is ignored on purpose (brief §13.1):
 * those photos carry other companies' watermarks/overlays and must not be published.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "public/images";
const FOLDERS = ["products", "factory", "stock", "people"];
const EXT_PRIORITY = [".webp", ".avif", ".jpg", ".jpeg", ".png"];
const OUT = "data/generated/image-manifest.json";

const manifest = {};
const skipped = [];

for (const folder of FOLDERS) {
  const dir = path.join(ROOT, folder);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    const ext = path.extname(file).toLowerCase();
    if (!EXT_PRIORITY.includes(ext)) continue;
    if (/replace/i.test(file)) {
      skipped.push(`${folder}/${file}`);
      continue;
    }
    const base = path.basename(file, path.extname(file)).toLowerCase();
    const key = `${folder}/${base}`;
    const existing = manifest[key];
    if (existing && EXT_PRIORITY.indexOf(existing.ext) <= EXT_PRIORITY.indexOf(ext)) continue;

    const meta = await sharp(path.join(dir, file)).metadata();
    const rotated = (meta.orientation ?? 1) >= 5;
    manifest[key] = {
      src: `/images/${folder}/${file}`,
      width: rotated ? meta.height : meta.width,
      height: rotated ? meta.width : meta.height,
      ext,
    };
  }
}

const sorted = Object.fromEntries(
  Object.entries(manifest)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => [k, { src: v.src, width: v.width, height: v.height }]),
);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
console.log(`image-manifest: ${Object.keys(sorted).length} image(s) found` + (skipped.length ? `, ${skipped.length} REPLACE file(s) ignored` : ""));
