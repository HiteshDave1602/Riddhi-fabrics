/**
 * Prepares the product photos taken from the client's "Product and Description.docx"
 * (word/media/imageN.*, copied to _source/product-docx/). Each photo is tied to the
 * docx heading it sits under, and is used only where that heading is the same product
 * name as on the website (case, plural, "&"/"and" and spacing ignored).
 *
 *   node scripts/prepare-docx-product-photos.mjs
 *
 * Crops off screenshot card edges where noted, caps the longest side at 1200 px
 * (never upscales) and saves WebP at quality 80 to public/images/products/<name>.webp.
 * The site shows them with object-contain on the #F6F9F5 background.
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

const SRC = "_source/product-docx";
const OUT = "public/images/products";
const MAX = 1200; // longest side, px
const QUALITY = 80;

const PHOTOS = [
  // Rounded screenshot frame on white: cut inside the corners.
  { name: "01-nutsche-filter-bags", file: "image1.png", crop: { left: 73, top: 29, width: 834, height: 689 } },
  // Card border on the right and bottom: cut it off, then trim the white margin.
  { name: "05-fbd-bags", file: "image5.png", crop: { left: 0, top: 0, width: 650, height: 452 }, trim: true },
  { name: "08-glass-fiber-filter-bags", file: "image8.png" },
  { name: "10-rvdf-bags", file: "image10.png" },
  { name: "11-sparkler-filter-pads-1", file: "image11.jpg" },
  { name: "16-leaf-filter-bags", file: "image16.jpeg" },
  { name: "19-pp-woven-cartridge-filters-1", file: "image19.jpeg" },
  { name: "20-pp-woven-cartridge-filters-2", file: "image20.jpg" },
  { name: "22-jet-mill-filter-bags", file: "image22.png" },
  { name: "23-rcvd-filter-bags", file: "image23.jpeg" },
  { name: "24-rvd-filter-bags", file: "image24.png" },
  { name: "27-bottom-discharge-centrifuge-bags", file: "image27.jpeg" },
  // Light-grey page bars either side of the photo panel: keep the panel only.
  { name: "28-membrane-filter-bags", file: "image28.png", crop: { left: 150, top: 0, width: 460, height: 460 } },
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
  await sharp(buf)
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out);
  const m = await sharp(out).metadata();
  console.log(`${p.name}.webp  ← ${p.file}  (${m.width}×${m.height}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
