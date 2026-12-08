import { SmartImage } from "./SmartImage";

/**
 * Photo grid for factory photos (brief §2.5). Every slot renders: the photo if it
 * exists in /public/images/factory, otherwise a placeholder. Lazy-loaded via next/image.
 *
 * Layout for 8 photos: the first is a large feature tile; the last spans two
 * columns, so every row is full on phones (2 cols) and desktop (4 cols).
 */
export function Gallery({ items }: { items: { imageKey: string; alt: string }[] }) {
  const last = items.length - 1;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((it, i) => {
        const feature = i === 0;
        const wide = i === last && items.length % 2 === 0;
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
