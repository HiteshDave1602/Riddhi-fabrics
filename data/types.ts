/** Shared content types. Pages render from data typed with these. */

export interface SeoMeta {
  title: string;
  description: string;
}

export type CategorySlug =
  | "filter-press-cloth"
  | "centrifuge-bags"
  | "liquid-filtration"
  | "dryer-mill-bags"
  | "dust-collection"
  | "allied-products";

export interface Category {
  slug: CategorySlug;
  /** Card / nav name */
  name: string;
  /** One-liner on the category card (Home §1.5) */
  cardLine: string;
  /** Base filename of the card photo in /public/images/products (no extension) */
  cardImage: string;
  h1: string;
  intro: string;
  seo: SeoMeta;
}

export interface Product {
  /** Anchor id on the category page, and the URL slug of a key product page */
  slug: string;
  category: CategorySlug;
  name: string;
  description: string;
  /** Optional: left out when the client hasn't supplied it */
  usedIn?: string;
  options?: string[];
  materials?: { label: "Fabric options" | "Material options"; items: string[] };
  /** The size item used in "What to send for a quote" */
  quoteItem: string;
  /** Base filenames in /public/images/products (no extension), in display order */
  images: string[];
  /** Present → the product also gets /products/{category}/{slug} */
  keyPage?: { seo: SeoMeta };
}

export type IconName =
  | "clock"
  | "box"
  | "flask"
  | "needle"
  | "phone"
  | "whatsapp"
  | "mail"
  | "pin"
  | "hours"
  | "chevron-down"
  | "chevron-right"
  | "arrow-right"
  | "menu"
  | "close"
  | "download"
  | "factory"
  | "drop"
  | "leaf"
  | "oil"
  | "filter-press"
  | "centrifuge"
  | "dryer"
  | "dust"
  | "pill"
  | "palette"
  | "sprout"
  | "flame"
  | "image"
  | "check";
