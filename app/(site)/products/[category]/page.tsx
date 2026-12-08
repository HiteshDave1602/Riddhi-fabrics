import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { productsInCategory } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrochureButton } from "@/components/ui/BrochureButton";
import { ProductSection } from "@/components/products/ProductSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

/** Only slugs from /data are valid – anything else is a real 404. */
export const dynamicParams = false;

/** The 6 category pages are generated at build time from data/categories.ts. */
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  return cat ? pageMetadata(cat.seo, `/products/${cat.slug}`) : {};
}

/** Category page (brief §5.1–5.6): every product in the category as an anchored section. */
export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const items = productsInCategory(cat.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Products", path: "/products" },
          { name: cat.name, path: `/products/${cat.slug}` },
        ])}
      />
      <PageHeader title={cat.h1} intro={cat.intro} crumbs={[{ label: "Products", href: "/products" }, { label: cat.name }]}>
        {/* Brochure button below the intro (brief §9) */}
        <div className="mt-8">
          <BrochureButton variant="outline-light" />
        </div>
      </PageHeader>

      {/* In-page product links */}
      {items.length > 1 && (
        <nav aria-label={`${cat.name} products`} className="sticky top-[4.25rem] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-20">
          <ul className="container-site flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            {items.map((p) => (
              <li key={p.slug} className="shrink-0">
                <Link
                  href={`#${p.slug}`}
                  className="inline-block rounded-full border border-line px-4 py-1.5 text-sm font-medium whitespace-nowrap text-charcoal transition-colors hover:border-leaf hover:text-brand"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="container-site divide-y divide-line py-14 sm:py-20">
        {items.map((p, i) => (
          <ProductSection key={p.slug} product={p} priority={i === 0} />
        ))}
      </div>
    </>
  );
}
