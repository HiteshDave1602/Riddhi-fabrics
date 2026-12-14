import type { Category, CategorySlug } from "./types";

/** The 6 product categories (brief §1.5 cards + §5.1–5.6 category headers). Order = display order. */
export const categories: Category[] = [
  {
    slug: "filter-press-cloth",
    name: "Filter Press Cloth",
    cardLine: "Standard, butterfly and zero leakage cloth for every type of filter press",
    cardImage: "14-filter-press-cloth-white",
    h1: "Filter Press Cloth",
    intro:
      "Filter press cloth made to your plate size, for clean filtration, good cake release and leak-free sealing. Available as standard cloth or butterfly cloth.",
    seo: {
      title: "Filter Press Cloth Manufacturer in Vapi | Standard & Butterfly Cloth | Riddhi Fabrics",
      description:
        "Custom filter press cloth, butterfly and zero leakage filter press cloth for plate-and-frame, recessed and membrane filter presses. For chemical, pharma, dye and ETP sludge.",
    },
  },
  {
    slug: "centrifuge-bags",
    name: "Centrifuge Bags",
    cardLine: "Top discharge, bottom discharge, manual, bag-lifting and peeler types",
    cardImage: "04-centrifuge-bags-white", // client photo labelled "Centrifuge bags"
    h1: "Centrifuge Bags",
    intro:
      "Centrifuge filter bags made to your basket size, built to hold up under high-speed operation batch after batch.",
    seo: {
      title: "Centrifuge Filter Bag Manufacturer in Vapi, Gujarat | Riddhi Fabrics",
      description:
        "Top discharge, bottom discharge, manual, bag-lifting and peeler centrifuge bags made to your basket size, for chemical and pharma plants. Urgent orders delivered quickly.",
    },
  },
  {
    slug: "liquid-filtration",
    name: "Liquid Filtration",
    cardLine: "Nutsche, candle, leaf, RVDF and liquid filter bags, plus sparkler pads",
    cardImage: "liquid-filtration-white", // client photo sent in chat 2026-12-14 (Nutsche product keeps its own photo)
    h1: "Liquid Filtration",
    intro:
      "Filter bags, sleeves and pads for solid–liquid separation, each sized to your equipment and matched to your process.",
    seo: {
      title: "Nutsche, Candle & Leaf Filter Bags, Sparkler Pads | Riddhi Fabrics Vapi",
      description:
        "Nutsche filter bags, candle and leaf filter bags, RVDF bags, PP and nylon liquid filter bags, and sparkler filter pads, made to measure in Vapi.",
    },
  },
  {
    slug: "dryer-mill-bags",
    name: "Dryer & Mill Bags",
    cardLine: "FBD, RVD, RCVD, jet mill and pulverizer bags",
    cardImage: "dryer-mill-bags-white", // client photo sent in chat 2026-12-14 (FBD product keeps its own photo)
    h1: "Dryer & Mill Bags",
    intro:
      "Filter bags that keep fine powder inside your dryer or mill while letting air and vapour pass freely.",
    seo: {
      title: "FBD Bags, RVD & RCVD Filter Bags, Jet Mill Bags | Riddhi Fabrics Vapi",
      description:
        "Fluid bed dryer (FBD) bags, rotary vacuum dryer (RVD) and rotary cone vacuum dryer (RCVD) bags, jet mill and pulverizer bags, made to size in Vapi.",
    },
  },
  {
    slug: "dust-collection",
    name: "Dust Collection",
    cardLine: "Dust collector, SFD, PTFE, glass fiber and membrane filter bags",
    cardImage: "dust-collection-white", // client photo sent in chat 2026-12-14 (was the PDF "Dust collection" photo)
    h1: "Dust Collection",
    intro:
      "Filter bags for bag houses and dust collectors, from everyday dust to high-temperature and chemically aggressive duty.",
    seo: {
      title: "Dust Collector Bags, PTFE & Glass Fiber Filter Bags | Riddhi Fabrics Vapi",
      description:
        "Dust collector and SFD filter bags in polyester, PP, Nomex, PTFE, glass fiber and PTFE membrane, for bag houses, pulse-jet collectors and spin flash dryers. Made to size in Vapi.",
    },
  },
  {
    slug: "allied-products",
    name: "Allied Products",
    cardLine: "Cartridge filters, lint-free cloths, HDPE filter cloth and bolting cloth",
    // Client photo sent in chat 2026-12-14, made square by scripts/prepare-allied-card.mjs.
    // cardFrame is the photo's own background colour, measured by that script.
    cardImage: "allied-products-card-square",
    cardFrame: "#fefefe",
    h1: "Allied Products",
    intro:
      "Along with our filter bags and cloth, we supply these related filtration and maintenance products, so you can source more from one trusted supplier.",
    seo: {
      title: "PP Cartridge Filters & Lint-Free Cloths | Riddhi Fabrics Vapi",
      description:
        "PP pleated and PP woven cartridge filters, lint-free cloths, HDPE filter cloth and bolting cloth, supplied alongside our filter bags and cloth.",
    },
  },
];

export const categoryHref = (slug: CategorySlug) => `/products/${slug}`;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
