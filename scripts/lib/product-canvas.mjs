/**
 * Puts every product photo on the same 1200×900 (4:3) canvas, so all products show at the
 * same size in their 4:3 frames on the site. Used by every prepare-*-product-photos script.
 *
 * - Cut-out on white or transparent (most of the border is near-white): the margin is
 *   trimmed, the product is scaled to fill FILL of the canvas, centred, and the white is
 *   tinted to the site's #F6F9F5 product background (multiply, so nothing gets a halo).
 * - Full photo with a real background: centre-cropped to 4:3 to fill the canvas when its shape
 *   is close to 4:3 (so little is lost); otherwise shown whole, centred on #F6F9F5.
 *
 * Small sources are upscaled so the files all share one size, unless maxUpscale caps it.
 */
import sharp from "sharp";

export const CANVAS = { width: 1200, height: 900 };
const FILL = 0.92; // share of the canvas a cut-out product may fill
const QUALITY = 80;
// #F6F9F5 as a per-channel multiplier: white becomes exactly the site's product background.
const TINT = [0xf6 / 255, 0xf9 / 255, 0xf5 / 255];
const BG = "#F6F9F5";
const COVER_TOLERANCE = 0.2; // crop a full photo to 4:3 only if its ratio is within 20% of 4:3

/** Share of border pixels (2 px deep) whose darkest channel is at least 225. */
async function lightBorderShare(buf) {
  const { data, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const v = (x, y) => {
    const i = (y * w + x) * c;
    return Math.min(data[i], data[i + 1], data[i + 2]);
  };
  const border = [];
  for (let x = 0; x < w; x++) for (const y of [0, 1, h - 2, h - 1]) border.push(v(x, y));
  for (let y = 0; y < h; y++) for (const x of [0, 1, w - 2, w - 1]) border.push(v(x, y));
  return border.filter((p) => p >= 225).length / border.length;
}

async function tryTrim(buf, opts) {
  try {
    return await sharp(buf).trim(opts).toBuffer();
  } catch {
    return buf; // nothing to trim
  }
}

/**
 * @param {Buffer} input  any image sharp reads (already cropped/cleaned by the caller)
 * @param {string} out    path of the .webp to write
 * @param {{ background?: "product" | "white", quality?: number, maxUpscale?: number }} [opts]
 *   background: "white" keeps a cut-out on pure #FFFFFF instead of tinting it to #F6F9F5: for
 *   Allied Products, whose frames are white (SmartImage frame="white"), so the canvas and the
 *   frame are one colour.
 *   quality: WebP quality (default 80).
 *   maxUpscale: for small cut-outs, never enlarge the product more than this; the 4:3 canvas
 *   shrinks instead of the product being stretched to fill 1200×900.
 * @returns {Promise<"cut-out" | "cut-out, white" | "photo" | "photo, whole">}
 */
export async function saveProductPhoto(input, out, { background = "product", quality = QUALITY, maxUpscale } = {}) {
  let flat = await sharp(input).rotate().flatten({ background: "#ffffff" }).removeAlpha().toBuffer();
  let isCutout = (await lightBorderShare(flat)) >= 0.85;
  if (!isCutout) {
    // A cut-out inside a thin frame line still counts as a cut-out once the line is trimmed.
    const unframed = await tryTrim(flat, { threshold: 20 });
    if ((await lightBorderShare(unframed)) >= 0.85) [flat, isCutout] = [unframed, true];
  }

  if (!isCutout) {
    const { width, height } = await sharp(flat).metadata();
    const target = CANVAS.width / CANVAS.height;
    const cover = Math.abs(width / height - target) / target <= COVER_TOLERANCE;
    await sharp(flat)
      .resize({ ...CANVAS, fit: cover ? "cover" : "contain", position: "centre", background: BG, kernel: "lanczos3" })
      .webp({ quality })
      .toFile(out);
    return cover ? "photo" : "photo, whole";
  }

  const trimmed = await tryTrim(flat, { background: "#ffffff", threshold: 30 });
  let size = CANVAS;
  if (maxUpscale) {
    const t = await sharp(trimmed).metadata();
    const scale = Math.min((CANVAS.width * FILL) / t.width, (CANVAS.height * FILL) / t.height);
    if (scale > maxUpscale) {
      // A 4:3 canvas just big enough for the product at maxUpscale, keeping the FILL margin.
      const w = Math.round(Math.max((t.width * maxUpscale) / FILL, (((t.height * maxUpscale) / FILL) * 4) / 3));
      size = { width: w, height: Math.round((w * 3) / 4) };
    }
  }
  const product = await sharp(trimmed)
    .resize({
      width: Math.round(size.width * FILL),
      height: Math.round(size.height * FILL),
      fit: "inside",
      kernel: "lanczos3",
    })
    .toBuffer();
  const { width, height } = await sharp(product).metadata();
  const left = Math.floor((size.width - width) / 2);
  const top = Math.floor((size.height - height) / 2);
  const canvas = sharp(product).extend({
    left,
    top,
    right: size.width - width - left,
    bottom: size.height - height - top,
    background: "#ffffff",
  });
  if (background === "white") {
    await canvas.webp({ quality }).toFile(out);
    return "cut-out, white";
  }
  await canvas.linear(TINT, [0, 0, 0]).webp({ quality }).toFile(out);
  return "cut-out";
}
