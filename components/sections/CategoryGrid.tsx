import Link from "next/link";
import { categories, categoryHref } from "@/data/categories";
import { productImageKey } from "@/lib/images";
import { SmartImage } from "@/components/media/SmartImage";
import { Icon } from "@/components/ui/Icon";

/**
 * The 6 category cards (brief §1.5), used on Home and /products.
 * Phones: compact rows (square thumbnail left). sm and up: classic cards with a 1:1 image.
 */
export function CategoryGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {categories.map((c) => (
        <li key={c.slug}>
          <Link
            href={categoryHref(c.slug)}
            className="group flex h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-all duration-200 hover:-translate-y-1 hover:border-leaf/50 hover:shadow-card sm:flex-col"
          >
            <SmartImage
              imageKey={productImageKey(c.cardImage)}
              alt={`${c.name} - Riddhi Fabrics, Vapi`}
              ratio="1/1"
              placeholderLabel={c.name}
              frame={c.cardFrame ?? "offwhite"}
              inset={!c.cardFrame}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 128px"
              className="w-28 shrink-0 self-start sm:w-full"
            />
            <div className="flex flex-1 flex-col border-l border-line p-4 sm:border-t sm:border-l-0 sm:p-6">
              <H className="text-lg font-semibold transition-colors group-hover:text-brand sm:text-xl">{c.name}</H>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-grey sm:mt-2 sm:text-base">{c.cardLine}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-leaf-600 sm:mt-5">
                View products
                <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
