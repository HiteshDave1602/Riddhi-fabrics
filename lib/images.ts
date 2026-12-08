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
 * Named slots for factory photos (brief §13.2). Drop a file named after the slot
 * into /public/images/factory (e.g. hero.jpg) and it replaces the placeholder.
 */
export const factorySlots = {
  hero: "factory/hero",
  why: "factory/why-riddhi",
  processCutting: "factory/process-cutting",
  processStitching: "factory/process-stitching",
  gallery: Array.from({ length: 8 }, (_, i) => `factory/gallery-${i + 1}`),
} as const;
