import type { CategorySlug, IconName, SeoMeta } from "./types";

/** Industries (brief §1.6 grid + §6 page). Order = display order. */

export interface Industry {
  /** Anchor id on /industries */
  slug: string;
  /** Name in the Home grid (§1.6) */
  name: string;
  /** Name on the Industries page (§6), when it differs */
  pageName?: string;
  icon: IconName;
  copy: string;
  categories: CategorySlug[];
  /** Product slugs shown as extra chips after the categories (linked to the product) */
  products?: string[];
}

export const industriesSeo: SeoMeta = {
  title: "Industries We Serve | Filter Bags for Pharma, Chemical, ETP & More | Riddhi Fabrics",
  description:
    "Filter bags and cloth for pharmaceutical, chemical, dye and pigment, effluent treatment, edible oil, food, fertiliser and carbon black industries.",
};

export const industriesPage = {
  h1: "Filtration for the Industries That Run Gujarat",
  intro:
    "Since 1986, we've supplied filter media to the process industries around Vapi, across Gujarat and across India. Each industry filters differently, so we start by understanding yours.",
  cta: { label: "Tell Us About Your Process", href: "/contact#rfq" },
};

export const industries: Industry[] = [
  {
    slug: "pharmaceuticals-api",
    name: "Pharmaceuticals & API",
    icon: "pill",
    copy: "Centrifuge bags, Nutsche filter bags, FBD bags and dryer bags for API and bulk-drug manufacturing, sized precisely for your equipment.",
    categories: ["centrifuge-bags", "liquid-filtration", "dryer-mill-bags"],
  },
  {
    slug: "chemicals",
    name: "Chemicals",
    icon: "flask",
    copy: "Filter press cloth, centrifuge bags, Nutsche filter bags, candle and RVDF bags for product recovery and slurry filtration, with fabric chosen for your chemistry and temperature.",
    categories: ["filter-press-cloth", "centrifuge-bags", "liquid-filtration"],
    products: ["nutsche-filter-bags"],
  },
  {
    slug: "dyes-pigments",
    name: "Dyes & Pigments",
    icon: "palette",
    copy: "Filter press cloth for clean filtration and easy cake release, plus liquid filter bags for dye solutions.",
    categories: ["filter-press-cloth", "liquid-filtration"],
  },
  {
    slug: "effluent-treatment",
    name: "Effluent Treatment (ETP, CETP, WTP)",
    pageName: "Effluent Treatment (ETP · CETP · WTP)",
    icon: "drop",
    copy: "Filter press cloth for dewatering biological, biomass and chemical sludge, made for long runs and steady performance.",
    categories: ["filter-press-cloth"],
  },
  {
    slug: "edible-oil-refining",
    name: "Edible Oil Refining",
    icon: "oil",
    copy: "Leaf filter bags, filter press cloth and sparkler pads for clear oil and efficient removal of solids.",
    categories: ["liquid-filtration", "filter-press-cloth"],
  },
  {
    slug: "food-processing",
    name: "Food Processing",
    icon: "leaf",
    copy: "Filter cloth, liquid filter bags and dryer bags for separation, clarification and drying.",
    categories: ["liquid-filtration", "dryer-mill-bags"],
  },
  {
    slug: "fertilisers",
    name: "Fertilisers",
    icon: "sprout",
    copy: "Chemical-resistant filter press cloth and dust collector bags for fertiliser processes.",
    categories: ["filter-press-cloth", "dust-collection"],
  },
  {
    slug: "carbon-black",
    name: "Carbon Black",
    icon: "flame",
    copy: "Higher mesh, PP multifilament and customised filter bags for capturing fine carbon black.",
    categories: ["dust-collection"],
  },
];
