"use client";

import Image from "next/image";
import { useState } from "react";
import type { ManifestImage } from "@/lib/images";
import { ImagePlaceholder } from "@/components/media/SmartImage";

export interface GalleryImage {
  img: ManifestImage | null;
  alt: string;
  /** Full photo with no plain background: drawn edge to edge, not padded (lib/images.ts) */
  fullBleed?: boolean;
}

/**
 * Key product page gallery (brief §5.0): main 4:3 photo on #F6F9F5 with thumbnails
 * when there's more than one. Missing photos show the placeholder.
 */
export function ProductGallery({ images, label }: { images: GalleryImage[]; label: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-line bg-offwhite">
        {current.img ? (
          <Image
            key={current.img.src}
            src={current.img.src}
            alt={current.alt}
            fill
            priority={active === 0}
            sizes="(min-width: 1024px) 600px, 100vw"
            className={current.fullBleed ? "object-cover" : "object-contain p-[6%]"}
          />
        ) : (
          <ImagePlaceholder alt={current.alt} label={label} />
        )}
      </div>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Product photos">
          {images.map((im, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === active}
                className={`relative block aspect-square w-full overflow-hidden rounded-xl border bg-offwhite transition-colors ${
                  i === active ? "border-leaf ring-2 ring-leaf/40" : "border-line hover:border-leaf/60"
                }`}
              >
                {im.img ? (
                  <Image src={im.img.src} alt="" fill sizes="120px" className={im.fullBleed ? "object-cover" : "object-contain p-2"} />
                ) : (
                  <ImagePlaceholder alt="" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
