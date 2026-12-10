import Link from "next/link";
import { industries, industriesPage, industriesSeo } from "@/data/industries";
import { categoryHref, getCategory } from "@/data/categories";
import { getProduct, productHref } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata = pageMetadata(industriesSeo, "/industries");

const chipClass =
  "inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-offwhite px-3.5 py-1.5 text-sm font-medium text-brand transition-colors hover:border-leaf hover:bg-leaf/10";

/** Industries We Serve (brief §6). Each industry has an anchor, linked from the Home grid. */
export default function IndustriesPage() {
  return (
    <>
      <PageHeader title={industriesPage.h1} intro={industriesPage.intro} crumbs={[{ label: "Industries" }]} />

      <Section tone="offwhite">
        <ul className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {industries.map((ind) => (
            <li
              key={ind.slug}
              id={ind.slug}
              className="flex scroll-mt-4 flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-shadow target:border-leaf target:shadow-card sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex size-13 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                  <Icon name={ind.icon} className="size-6" />
                </span>
                <h2 className="text-xl leading-snug font-semibold sm:text-[1.35rem]">{ind.pageName ?? ind.name}</h2>
              </div>
              <p className="mt-5 flex-1 leading-relaxed text-grey">{ind.copy}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Products for ${ind.name}`}>
                {ind.categories.map((slug) => {
                  const cat = getCategory(slug);
                  if (!cat) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={categoryHref(slug)}
                        className={chipClass}
                      >
                        {cat.name}
                        <Icon name="arrow-right" className="size-3.5" />
                      </Link>
                    </li>
                  );
                })}
                {ind.products?.map((slug) => {
                  const p = getProduct(slug);
                  if (!p) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={productHref(p)}
                        className={chipClass}
                      >
                        {p.name}
                        <Icon name="arrow-right" className="size-3.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Button href={industriesPage.cta.href} size="lg" iconRight="arrow-right">
            {industriesPage.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
