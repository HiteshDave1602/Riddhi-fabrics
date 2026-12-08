/**
 * Builds web-ready logo files from the client's PNG logo (white background).
 *
 *   node scripts/make-logo.mjs [path/to/logo.png]
 *
 * Outputs (public/images/brand/ and app/):
 *   logo.png            full stacked logo, transparent – for light backgrounds
 *   logo-on-dark.png    full stacked logo recoloured for the dark green panels (footer)
 *   logo-header.png     horizontal lockup: RF monogram + wordmark – for the header
 *   logo-mark.png       RF monogram only, transparent
 *   app/icon.png, app/apple-icon.png, app/favicon.ico   favicons from the RF monogram
 *
 * When the vector logo arrives, replace these files with exports from the vector
 * (same names) – nothing else in the site needs to change.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = process.argv[2] ?? "_source/logo.png";
const OUT = "public/images/brand";
fs.mkdirSync(OUT, { recursive: true });

// Bounding boxes measured on the 1254×1254 source PNG.
const BOX = {
  mark: { top: 81, bottom: 802, left: 190, right: 1076 },
  riddhi: { top: 843, bottom: 969, left: 206, right: 1047 },
  fabrics: { top: 1003, bottom: 1059 },
  all: { top: 81, bottom: 1124, left: 190, right: 1076 },
};

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;

/** Un-composite from white: smallest alpha that explains each pixel. */
function toRgba(recolour) {
  const out = Buffer.alloc(W * H * 4);
  for (let p = 0; p < W * H; p++) {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    // Noise floor: near-white JPEG/AI artefacts (≥ 247) become fully transparent.
    const FLOOR = 8;
    const a = Math.max(0, 255 - Math.min(r, g, b) - FLOOR) / (255 - FLOOR);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    let cr = 0, cg = 0, cb = 0;
    if (a > 0) {
      cr = clamp((r - (1 - a) * 255) / a);
      cg = clamp((g - (1 - a) * 255) / a);
      cb = clamp((b - (1 - a) * 255) / a);
    }
    let rgb = [cr, cg, cb];
    if (recolour && a > 0) rgb = recolour(cr, cg, cb);
    out[p * 4] = rgb[0];
    out[p * 4 + 1] = rgb[1];
    out[p * 4 + 2] = rgb[2];
    out[p * 4 + 3] = Math.round(a * 255);
  }
  return out;
}

/** For dark panels: deep greens → off-white, greys → light grey, leaf greens kept. */
function onDark(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2 / 255;
  const sat = max === 0 ? 0 : (max - min) / max;
  if (sat < 0.18) return [214, 224, 217]; // grey text → light grey
  if (l < 0.3) return [246, 249, 245]; // deep green → off-white #F6F9F5
  return [r, g, b]; // leaf / mid greens stay
}

const raw = (buf) => sharp(buf, { raw: { width: W, height: H, channels: 4 } });
const crop = (buf, b, pad = 0) =>
  raw(buf).extract({
    left: Math.max(0, b.left - pad),
    top: Math.max(0, b.top - pad),
    width: Math.min(W, b.right + pad + 1) - Math.max(0, b.left - pad),
    height: Math.min(H, b.bottom + pad + 1) - Math.max(0, b.top - pad),
  });

const light = toRgba();
const dark = toRgba(onDark);

// Full stacked logo
await crop(light, BOX.all, 8).png().toFile(path.join(OUT, "logo.png"));
await crop(dark, BOX.all, 8).png().toFile(path.join(OUT, "logo-on-dark.png"));

// Monogram
const markBuf = await crop(light, BOX.mark, 4).png().toBuffer();
await sharp(markBuf).toFile(path.join(OUT, "logo-mark.png"));

// Header lockup: monogram (left) + RIDDHI / FABRICS wordmark (right)
const LOCK_H = 240;
const markImg = await sharp(markBuf).resize({ height: LOCK_H }).png().toBuffer();
const markMeta = await sharp(markImg).metadata();
const word = await crop(light, { ...BOX.riddhi, bottom: BOX.fabrics.bottom }, 2)
  .png()
  .toBuffer()
  .then((b) => sharp(b).resize({ height: Math.round(LOCK_H * 0.62) }).png().toBuffer());
const wordMeta = await sharp(word).metadata();
const GAP = Math.round(LOCK_H * 0.12);
await sharp({
  create: {
    width: markMeta.width + GAP + wordMeta.width,
    height: LOCK_H,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([
    { input: markImg, left: 0, top: 0 },
    { input: word, left: markMeta.width + GAP, top: Math.round((LOCK_H - wordMeta.height) / 2) },
  ])
  .png()
  .toFile(path.join(OUT, "logo-header.png"));

// Favicons from the monogram, centred on a square canvas
async function squareMark(size, background) {
  const inner = Math.round(size * 0.86);
  const m = await sharp(markBuf).resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: m, gravity: "center" }])
    .png()
    .toBuffer();
}
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const white = { r: 255, g: 255, b: 255, alpha: 1 };
fs.writeFileSync("app/icon.png", await squareMark(512, clear));
fs.writeFileSync("app/apple-icon.png", await squareMark(180, white));

// favicon.ico with one embedded 48×48 PNG
const png48 = await squareMark(48, clear);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
header.writeUInt8(48, 6); // width
header.writeUInt8(48, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bpp
header.writeUInt32LE(png48.length, 14);
header.writeUInt32LE(22, 18);
fs.writeFileSync("app/favicon.ico", Buffer.concat([header, png48]));

console.log("Logo files written to", OUT, "and app/");
