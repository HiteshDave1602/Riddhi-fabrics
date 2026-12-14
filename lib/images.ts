import manifest from "@/data/generated/image-manifest.json";

export interface ManifestImage {
  src: string;
  width: number;
  height: number;
}

const images = manifest as Record<string, ManifestImage>;

/**
 * Looks up a photo by key, e.g. "products/14-filter-press-cloth" or "factory/hero".
 * Returns undefined when the file hasn't been added yet → callers show a placeholder.
 */
export function getImage(key: string): ManifestImage | undefined {
  return images[key.toLowerCase()];
}

export const productImageKey = (baseName: string) => `products/${baseName}`;

/**
 * Product photos that are full photos with no plain background (the subject runs off every
 * edge), so they can't sit inside a padded frame without showing a box. These are drawn edge to
 * edge (object-cover, no padding) in every frame. Each one is made at exactly 4:3, so it fills a
 * 4:3 frame uncropped; square thumbnails trim only the sides.
 */
const fullBleedImages = new Set<string>([
  "products/25-top-discharge-centrifuge-bags-fill",
  "products/10-rvdf-bags-fill",
  "products/08-glass-fiber-filter-bags-hd",
  "products/hdpe-filter-cloth-hd",
  "products/bolting-cloth-hd",
  "products/12-pp-pleated-cartridge-filters-soft",
  "products/20-pp-woven-cartridge-filters-hd",
]);

export const isFullBleed = (key: string) => fullBleedImages.has(key.toLowerCase());

/**
 * Named slots for factory photos (brief §13.2). Drop a file named after the slot
 * into /public/images/factory (e.g. hero.jpg) and it replaces the placeholder.
 */
export const factorySlots = {
  hero: "factory/hero",
  why: "factory/why-riddhi",
  processCutting: "factory/process-cutting-laser",
  processStitching: "factory/process-stitching-seam",
  // About gallery, in display order. A replaced photo gets a NEW file name (not the old
  // one), so browser and next/image caches can't keep serving the previous picture.
  gallery: [
    "factory/gallery-1",
    "factory/gallery-2",
    "factory/gallery-3",
    "factory/gallery-4",
    "factory/gallery-5",
    "factory/gallery-laser-cutting",
    "factory/gallery-cutting-table",
  ],
} as const;
