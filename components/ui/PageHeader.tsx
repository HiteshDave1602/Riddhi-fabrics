import Link from "next/link";
import { Icon } from "./Icon";
import { WovenPattern } from "./WovenPattern";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Dark green page header for inner pages: breadcrumbs, the page's single H1, optional intro.
 * (BreadcrumbList schema for product pages is added in Phase 6.)
 */
export function PageHeader({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  /** Trail after "Home"; the last item is the current page */
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-offwhite">
      <WovenPattern tone="dark" cols={5} rows={4} className="absolute top-1/2 -right-32 -z-10 w-[34rem] -translate-y-1/2 lg:right-0 lg:w-[38rem]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/90 to-transparent" />
      <div className="container-site pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-offwhite/65">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <Icon name="chevron-right" className="size-3.5 text-leaf" />
                {c.href && i < crumbs.length - 1 ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-offwhite/90">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8 max-w-3xl">
          <h1 className="text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">{title}</h1>
          <span className="accent-rule mt-6 block" aria-hidden="true" />
          {intro && <p className="mt-6 text-base leading-relaxed text-offwhite/85 sm:text-lg">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
