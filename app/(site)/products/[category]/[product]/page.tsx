import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryHref, getCategory } from "@/data/categories";
import { getProduct, keyProducts, productHref, productImageAlt, productsInCategory } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { getImage, isFullBleed, productImageKey } from "@/lib/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/media/SmartImage";
import { UspStrip } from "@/components/sections/UspStrip";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductSpecs } from "@/components/products/ProductSpecs";
import { QuoteActions } from "@/components/products/QuoteActions";
import { QuoteChecklist } from "@/components/products/QuoteChecklist";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, productSchema } from "@/lib/schema";

/** Only slugs from /data are valid – anything else is a real 404. */
export const dynamicParams = false;

/** Only the 7 key products (those with `keyPage` in data/products.ts) get their own page. */
export function generateStaticParams() {
  return keyProducts.map((p) => ({ category: p.category, product: p.slug }));
}

function resolve(category: string, slug: string) {
  const product = getProduct(slug);
  if (!product?.keyPage || product.category !== category) return null;
  const cat = getCategory(category);
  return cat ? { product, cat, seo: product.keyPage.seo } : null;
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const { category, product } = await params;
  const r = resolve(category, product);
  return r ? pageMetadata(r.seo, `/products/${category}/${product}`) : {};
}

/** Key product page – page order per brief §5.0. */
export default async function KeyProductPage({ params }: PageProps<"/products/[category]/[product]">) {
  const { category, product: slug } = await params;
  const r = resolve(category, slug);
  if (!r) notFound();
  const { product, cat } = r;

  const gallery = product.images.map((base, i) => ({
    img: getImage(productImageKey(base)) ?? null,
    alt: productImageAlt(product, i),
    fullBleed: isFullBleed(productImageKey(base)),
  }));
  const related = productsInCategory(cat.slug).filter((p) => p.slug !== product.slug);
  const path = `/products/${cat.slug}/${product.slug}`;

  return (
    <>
      <JsonLd data={productSchema(product, cat, path)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Products", path: "/products" },
          { name: cat.name, path: categoryHref(cat.slug) },
          { name: product.name, path },
        ])}
      />
      {/* 1. H1 + description */}
      <PageHeader
        title={product.name}
        intro={product.description}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: cat.name, href: categoryHref(cat.slug) },
          { label: product.name },
        ]}
      >
        <div className="mt-8">
          <QuoteActions productSlug={product.slug} onDark location="key_product_header" />
        </div>
      </PageHeader>

      {/* 2. Photo gallery + 3. Used in / Options / Fabric options + 4. What to send for a quote */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={gallery} label={product.name} />
          <div>
            <h2 className="text-2xl font-semibold">Product details</h2>
            <span className="accent-rule mt-4 block" aria-hidden="true" />
            <div className="mt-7">
              <ProductSpecs product={product} />
            </div>
            <div className="mt-9">
              <QuoteChecklist quoteItem={product.quoteItem} />
            </div>
            <div className="mt-8">
              <QuoteActions productSlug={product.slug} location="key_product_details" />
            </div>
          </div>
        </div>
      </Section>

      {/* 5. USP strip */}
      <section aria-label="Why Riddhi Fabrics" className="bg-white pb-16 sm:pb-20">
        <div className="container-site">
          <UspStrip />
        </div>
      </section>

      {/* 6. Process strip */}
      <ProcessStrip tone="tint" />

      {/* 7. Related products */}
      {related.length > 0 && (
        <Section tone="white">
          <SectionHeading title={`More ${cat.name}`} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={productHref(p)}
                  className="group flex h-full items-center gap-4 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-3 pr-5 transition-all hover:border-leaf/50 hover:shadow-card"
                >
                  <SmartImage
                    imageKey={productImageKey(p.images[0])}
                    alt={productImageAlt(p)}
                    ratio="1/1"
                    sizes="96px"
                    className="w-24 shrink-0 rounded-xl"
                  />
                  <span className="flex-1 font-heading font-semibold text-charcoal group-hover:text-brand">{p.name}</span>
                  <Icon name="arrow-right" className="size-4 shrink-0 text-leaf transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      {/* 8. Pre-footer CTA band comes from app/(site)/layout.tsx */}
    </>
  );
}
