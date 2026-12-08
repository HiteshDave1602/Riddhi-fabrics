import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { categories } from "@/data/categories";
import { keyProducts } from "@/data/products";

/** /sitemap.xml – every route in the brief's sitemap (§0.3), generated from /data. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.7 },
    { path: "/our-process", priority: 0.7 },
    { path: "/products", priority: 0.9 },
    ...categories.map((c) => ({ path: `/products/${c.slug}`, priority: 0.8 })),
    ...keyProducts.map((p) => ({ path: `/products/${p.category}/${p.slug}`, priority: 0.8 })),
    { path: "/industries", priority: 0.7 },
    { path: "/fabric-guide", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
  ];

  return pages.map((p) => ({ url: url(p.path), lastModified, changeFrequency: "monthly", priority: p.priority }));
}
