import { SmartImage } from "./SmartImage";

/**
 * Photo grid for factory photos (brief §2.5). Every slot renders: the photo if it
 * exists in /public/images/factory, otherwise a placeholder. Lazy-loaded via next/image.
 *
 * Layout: the first photo is a large feature tile (2×2 on desktop); just enough
 * of the last photos span two columns that every row is full on phones (2 cols)
 * and desktop (4 cols). 8 photos → last one wide; 7 photos → last two wide.
 */
export function Gallery({ items }: { items: { imageKey: string; alt: string }[] }) {
  const n = items.length;
  // Desktop cells used = 4 (feature) + (n - 1) + one extra per wide tile; make it a multiple of 4.
  const wideCount = n > 1 ? (4 - ((n + 3) % 4)) % 4 : 0;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((it, i) => {
        const feature = i === 0;
        const wide = !feature && i >= n - wideCount;
        return (
          <li key={it.imageKey} className={feature ? "col-span-2 lg:row-span-2" : wide ? "col-span-2" : ""}>
            <SmartImage
              imageKey={it.imageKey}
              alt={it.alt}
              ratio={wide ? "8/3" : "4/3"}
              fit="cover"
              sizes={feature || wide ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              className={`rounded-2xl ${feature ? "lg:aspect-auto lg:h-full" : ""}`}
            />
          </li>
        );
      })}
    </ul>
  );
}
