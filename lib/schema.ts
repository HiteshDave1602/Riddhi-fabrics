import { site } from "@/data/site";
import type { Faq } from "@/data/faq";
import type { Category, Product } from "@/data/types";
import { getImage, productImageKey } from "./images";

/** JSON-LD builders (brief §11). */

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
const BUSINESS_ID = `${site.url}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: site.name,
    description: site.footer.about,
    url: site.url,
    logo: abs("/images/brand/logo.png"),
    image: abs("/images/brand/logo.png"),
    email: site.email,
    telephone: site.phones.map((p) => p.display.replace(/\s+/g, " ")),
    foundingDate: String(site.foundingYear),
    founder: { "@type": "Person", name: "Harshad Naik" },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    ...(site.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude } } : {}),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.openingDays,
        opens: site.openingHours.opens,
        closes: site.openingHours.closes,
      },
    ],
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "sales",
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.path === "/" ? site.url : abs(it.path),
    })),
  };
}

export function productSchema(product: Product, category: Category, path: string) {
  const images = product.images.map((b) => getImage(productImageKey(b))).filter(Boolean).map((img) => abs(img!.src));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: category.name,
    url: abs(path),
    ...(images.length ? { image: images } : {}),
    ...(product.materials ? { material: product.materials.items.join(", ") } : {}),
    brand: { "@type": "Brand", name: site.name },
    manufacturer: { "@id": BUSINESS_ID, "@type": "LocalBusiness", name: site.name },
  };
}
