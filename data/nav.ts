import { categories, categoryHref } from "./categories";

export interface NavLink {
  label: string;
  href: string;
}

/** Header nav (brief §0.3). "Products" gets a dropdown of the 6 categories + brochure. */
export const mainNav: (NavLink & { children?: NavLink[] })[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Process", href: "/our-process" },
  {
    label: "Products",
    href: "/products",
    children: categories.map((c) => ({ label: c.name, href: categoryHref(c.slug) })),
  },
  { label: "Industries", href: "/industries" },
  { label: "Fabric Guide", href: "/fabric-guide" },
  { label: "Contact", href: "/contact" },
];

/** Footer columns (brief §12) */
export const footerProducts: NavLink[] = categories.map((c) => ({
  label: c.name,
  href: categoryHref(c.slug),
}));

export const footerCompany: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/our-process" },
  { label: "Industries", href: "/industries" },
  { label: "Fabric Guide", href: "/fabric-guide" },
  { label: "Contact", href: "/contact" },
];
