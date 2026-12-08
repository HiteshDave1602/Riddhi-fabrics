import Link from "next/link";
import { categories, categoryHref } from "@/data/categories";
import { productAnchorHref, productsInCategory, productsOverview } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BrochureButton } from "@/components/ui/BrochureButton";
import { Icon } from "@/components/ui/Icon";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata(productsOverview.seo, "/products");

/** Products overview (brief §4). */
export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Products", path: "/products" }])} />
      <PageHeader title={productsOverview.h1} intro={productsOverview.intro} crumbs={[{ label: "Products" }]}>
        <div className="mt-8">
          <BrochureButton variant="outline-light" />
        </div>
      </PageHeader>

      {/* Material bar */}
      <section aria-label="Filter materials we work with" className="border-b border-line bg-tint">
        <div className="container-site flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-2">
            {productsOverview.materials.map((m) => (
              <li key={m} className="rounded-full border border-brand/15 bg-white px-3.5 py-1.5 text-sm font-medium text-brand">
                {m}
              </li>
            ))}
          </ul>
          <Link
            href={productsOverview.fabricGuideLink.href}
            className="shrink-0 font-heading text-sm font-semibold text-brand underline decoration-leaf decoration-2 underline-offset-4 hover:text-leaf-600"
          >
            {productsOverview.fabricGuideLink.label}
          </Link>
        </div>
      </section>

      {/* Category grid */}
      <Section tone="white">
        <CategoryGrid headingLevel="h2" />
      </Section>

      {/* Full product list under each category */}
      <Section tone="offwhite">
        <SectionHeading title="All Products" />
        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c.slug}>
              <h3 className="text-lg font-semibold">
                <Link href={categoryHref(c.slug)} className="hover:text-brand">
                  {c.name}
                </Link>
              </h3>
              <span className="mt-3 block h-px w-full bg-line" aria-hidden="true" />
              <ul className="mt-3 space-y-1">
                {productsInCategory(c.slug).map((p) => (
                  <li key={p.slug}>
                    <Link href={productAnchorHref(p)} className="group flex items-center justify-between gap-3 py-1.5 text-grey hover:text-brand">
                      {p.name}
                      <Icon name="chevron-right" className="size-4 shrink-0 text-leaf transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
