import type { Metadata } from "next";
import { site } from "@/data/site";
import type { SeoMeta } from "@/data/types";

/**
 * Builds page metadata from the brief's SEO title + meta description.
 * Titles are used exactly as written (absolute, no template suffix).
 */
export function pageMetadata(seo: SeoMeta, path: string): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url,
      title: seo.title,
      description: seo.description,
      images: [{ url: "/images/brand/logo.png", alt: `${site.name} logo` }],
    },
    twitter: {
      card: "summary",
      title: seo.title,
      description: seo.description,
    },
  };
}
