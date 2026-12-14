import Link from "next/link";
import type { Product } from "@/data/types";
import { productImageAlt } from "@/data/products";
import { productImageKey } from "@/lib/images";
import { SmartImage } from "@/components/media/SmartImage";
import { Icon } from "@/components/ui/Icon";
import { ProductSpecs } from "./ProductSpecs";
import { QuoteActions } from "./QuoteActions";

/**
 * One product on its category page (brief §5.0):
 * Photo (left) → Name → Description → Used in → Options → Fabric options → Get a Quote + WhatsApp.
 * The section id is the product's anchor.
 */
export function ProductSection({ product, priority = false }: { product: Product; priority?: boolean }) {
  const keyHref = product.keyPage ? `/products/${product.category}/${product.slug}` : null;

  return (
    <article id={product.slug} aria-labelledby={`${product.slug}-title`} className="scroll-mt-16 py-12 first:pt-0 last:pb-0 sm:py-16">
      <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 lg:gap-16">
        <div className="md:sticky md:top-44 md:self-start">
          <SmartImage
            imageKey={productImageKey(product.images[0])}
            alt={productImageAlt(product)}
            ratio="4/3"
            placeholderLabel={product.name}
            priority={priority}
            frame={product.category === "allied-products" ? "white" : "offwhite"}
            sizes="(min-width: 1024px) 460px, (min-width: 768px) 40vw, 100vw"
            className="rounded-[var(--radius-card)] border border-line"
          />
        </div>
        <div>
          <h2 id={`${product.slug}-title`} className="text-2xl font-semibold sm:text-[1.75rem]">
            {product.name}
          </h2>
          <span className="accent-rule mt-4 block" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-grey sm:text-lg">{product.description}</p>
          <div className="mt-7">
            <ProductSpecs product={product} />
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <QuoteActions productSlug={product.slug} location={`product_${product.slug}`} />
            {keyHref && (
              <Link href={keyHref} className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand hover:text-leaf-600">
                Full product details
                <Icon name="arrow-right" className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
