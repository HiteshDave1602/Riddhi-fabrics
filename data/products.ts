import type { CategorySlug, Product } from "./types";

/**
 * Every product (brief §5.1–5.6), in display order within each category.
 * - `slug` is the anchor on the category page (e.g. /products/liquid-filtration#candle-filter-bags)
 *   and the value used to pre-select the product in the RFQ form (?product=slug).
 * - `keyPage` → the product also gets /products/{category}/{slug} (the 7 key product pages).
 * - `images` are base filenames in /public/images/products (see docs/IMAGES.md). Files the brief
 *   marks REPLACE are listed by their clean name and show a placeholder until a clean photo is added.
 */
export const products: Product[] = [
  /* ---------------- 5.1 Filter Press Cloth ---------------- */
  {
    slug: "filter-press-cloth",
    category: "filter-press-cloth",
    name: "Filter Press Cloth",
    description:
      "Made to your plate's exact dimensions and feed-hole positions, our filter press cloth separates solids from liquids cleanly and releases the cake easily, cycle after cycle.",
    usedIn:
      "plate-and-frame, recessed chamber and membrane filter presses in chemical, dye and pigment, pharmaceutical and edible oil plants, and for sludge dewatering in ETP, CETP and WTP, including biomass sludge.",
    options: ["stitched edges", "feed holes and corner holes to your plate drawing", "all standard and custom plate sizes"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "Cotton", "PTFE", "PP Multifilament", "Monofilament", "Mono Multi"] },
    quoteItem: "plate size, number of plates and filter press make",
    images: ["14-filter-press-cloth-white"],
  },
  {
    slug: "butterfly-filter-press-cloth",
    category: "filter-press-cloth",
    name: "Butterfly Filter Press Cloth",
    description:
      "Two cloth panels joined by a stitched centre neck, so a single piece covers both faces of the filter plate. Quick to fit, quick to replace and well sealed around the feed hole.",
    usedIn: "recessed chamber filter presses with a centre feed",
    options: ["made to your plate size and neck diameter"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "PP Multifilament", "Monofilament", "Mono Multi"] },
    quoteItem: "plate size and centre feed hole diameter",
    images: ["15-butterfly-filter-press-cloth-white"],
  },
  {
    slug: "zero-leakage-filter-press-cloth",
    category: "filter-press-cloth",
    name: "Zero Leakage Filter Press Cloth",
    description:
      "Designed with a tight sealed border, our Zero Leakage Filter Press Cloths stop liquid and slurry drips during pressing. Made from strong Polypropylene, Polyester, and Nylon fabrics, they give cleaner output, prevent spills, and release cake easily. Custom-cut to your plate size, they're great for chemical, pharma, dye, pigment, and ETP plants.",
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon"] },
    quoteItem: "size and quantity",
    images: ["zero-leakage-filter-press-cloth-white"],
  },

  /* ---------------- 5.2 Centrifuge Bags ---------------- */
  {
    slug: "top-discharge",
    category: "centrifuge-bags",
    name: "Top Discharge Centrifuge Bags",
    description:
      "Made to fit snugly inside top discharge basket centrifuges, these bags hold the product securely during spinning and make manual cake removal from the top quick and clean.",
    usedIn: "top discharge basket centrifuges in chemical, API and bulk-drug manufacturing",
    options: [
      "made to your basket diameter and height",
      "fitting with drawstring, elastic or rim to suit your basket",
      "anti-static fabric for solvent duty",
    ],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "PTFE", "Anti-static"] },
    quoteItem: "basket diameter and height",
    // 26 (a second top discharge photo) was never supplied; add it back here when it arrives.
    images: ["25-top-discharge-centrifuge-bags-fill", "04-centrifuge-bags-white"],
    keyPage: {
      seo: {
        title: "Top Discharge Centrifuge Bags | Custom Size | Riddhi Fabrics Vapi",
        description:
          "Top discharge centrifuge filter bags made to your basket diameter and height for chemical, API and bulk-drug plants. No minimum order.",
      },
    },
  },
  {
    slug: "bottom-discharge",
    category: "centrifuge-bags",
    name: "Bottom Discharge Centrifuge Bags",
    description:
      "Built for bottom discharge basket centrifuges, these bags hold the solids firmly during spinning and let the cake drop cleanly through the bottom opening at discharge.",
    usedIn: "bottom discharge basket centrifuges in chemical, API and bulk-drug plants",
    options: ["made to your basket diameter, height and bottom opening", "anti-static fabric for solvent duty"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "PTFE", "Anti-static"] },
    quoteItem: "basket diameter, height and bottom opening size",
    images: ["27-bottom-discharge-centrifuge-bags-white"], // client photo (sent in chat 2026-12-14)
    keyPage: {
      seo: {
        title: "Bottom Discharge Centrifuge Bags | Custom Size | Riddhi Fabrics Vapi",
        description:
          "Bottom discharge centrifuge filter bags made to your basket size, built for clean cake discharge in chemical and pharma plants.",
      },
    },
  },
  {
    // Added from the client's "last Changes required on website" document (2026-12-14); copy as supplied.
    slug: "manual-centrifuge-bags",
    category: "centrifuge-bags",
    name: "Manual Centrifuge Bags",
    description:
      "Made to fit snugly inside centrifuge baskets, our Centrifuge Bags separate solids from liquids cleanly during high-speed spinning and make cake unloading quick and easy. Custom-stitched from strong Polypropylene, Polyester, and Nylon fabrics with reinforced seams, they prevent leaks and handle heavy loads. Tailored to your exact basket size, they're ideal for pharmaceutical, chemical, bulk drug, and food plants.",
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon"] },
    quoteItem: "basket diameter and height",
    images: ["manual-centrifuge-bags-hd"], // client white studio shot (sent in chat 2026-12-14)
  },
  {
    slug: "bag-lifting",
    category: "centrifuge-bags",
    name: "Bag-Lifting Centrifuge Bags",
    description:
      "Designed so the whole bag, with the cake inside, can be lifted out of the basket, making unloading faster and reducing product handling.",
    usedIn: "bag-lifting basket centrifuges in chemical and pharmaceutical plants",
    options: ["made to your basket size", "reinforced lifting loops and fittings"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "Anti-static"] },
    quoteItem: "basket diameter and height, and lifting arrangement",
    // Client photo sent in chat 2026-12-14 (replaced the low-resolution PDF photo)
    images: ["30-bag-lifting-centrifuge-bags-white"],
  },
  {
    slug: "peeler",
    category: "centrifuge-bags",
    name: "Peeler Centrifuge Bags",
    description:
      "Made for peeler centrifuges, where a blade scrapes the cake off while the basket spins. The fabric has to fit tightly and stand up to repeated peeling without stretching or tearing.",
    usedIn: "horizontal peeler centrifuges in chemical and pharmaceutical plants",
    options: ["made to your basket diameter and width"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "PTFE"] },
    quoteItem: "basket diameter and width, and centrifuge make",
    images: ["21-peeler-centrifuge-bags-white"], // client photo (sent in chat 2026-12-14)
    keyPage: {
      seo: {
        title: "Peeler Centrifuge Bags & Cloth | Riddhi Fabrics Vapi",
        description:
          "Peeler centrifuge filter cloth and bags made to fit your basket, built for repeated peeling and continuous operation.",
      },
    },
  },

  /* ---------------- 5.3 Liquid Filtration ---------------- */
  {
    slug: "nutsche-filter-bags",
    category: "liquid-filtration",
    name: "Nutsche Filter Bags",
    description:
      "Precisely sized filter bags and cloths for Nutsche filters and agitated Nutsche filter dryers (ANFD). They fit the vessel exactly, resist process chemicals and retain fine products through filtering, washing and drying.",
    usedIn: "Nutsche filters and ANFDs in API, bulk-drug and specialty chemical plants",
    options: ["made to your vessel diameter and fitting arrangement"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "PTFE"] },
    quoteItem: "vessel diameter and fitting arrangement (a photo or drawing helps)",
    images: ["01-nutsche-filter-bags-white"], // client photo (sent in chat 2026-12-14; same photo as the Liquid Filtration card)
    keyPage: {
      seo: {
        title: "Nutsche Filter Bags & ANFD Filter Cloth Manufacturer | Riddhi Fabrics Vapi",
        description:
          "Custom Nutsche filter bags and ANFD filter cloth made to your vessel size for API and specialty chemical plants. No minimum order.",
      },
    },
  },
  {
    slug: "candle-filter-bags",
    category: "liquid-filtration",
    name: "Candle Filter Bags",
    description:
      "Made to slip snugly over the candles of candle filters, these bags capture fine solids and release the cake cleanly during backwash.",
    usedIn: "candle filters in chemical, pharmaceutical and edible oil processes",
    options: ["made to your candle length and diameter"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "PTFE"] },
    quoteItem: "candle length and diameter, and number of candles",
    images: ["17-candle-filter-bags-white", "18-candle-filter-bags"], // 17 = client photo (sent in chat 2026-12-14); 18 REPLACE in brief
  },
  {
    slug: "leaf-filter-bags",
    category: "liquid-filtration",
    name: "Leaf Filter Bags",
    description: "Made to fit tightly over the leaves of pressure leaf filters for clear filtrate and easy cake release.",
    usedIn: "pressure leaf filters in edible oil refining, chemical and pharmaceutical processes",
    options: ["made to your leaf dimensions"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon", "Cotton"] },
    quoteItem: "leaf dimensions and number of leaves",
    images: ["16-leaf-filter-bags-white"], // client photo (sent in chat 2026-12-14)
  },
  {
    slug: "rvdf-bags",
    category: "liquid-filtration",
    name: "Rotary Vacuum Drum Filter (RVDF) Bags",
    description:
      "Made to wrap tightly around rotary vacuum drum filters, so the drum can separate solids continuously and release the cake cleanly at every turn.",
    usedIn: "rotary vacuum drum filters in chemical and process industries",
    options: ["made to your drum diameter and width"],
    materials: { label: "Fabric options", items: ["PP", "Polyester", "Nylon"] },
    quoteItem: "drum diameter and width",
    images: ["10-rvdf-bags-fill"],
  },
  {
    slug: "pp-nylon-filter-bags",
    category: "liquid-filtration",
    name: "PP & Nylon Filter Bags",
    description:
      "Liquid filter bags for bag-filter housings, used to remove dirt and particles from process liquids. Available in PP felt and nylon mesh, with ring or collar fittings to suit your housing.",
    usedIn: "bag-filter housings in chemical, dye, water treatment and food processes",
    options: ["standard and custom sizes", "micron ratings to suit your process", "ring/collar types"],
    materials: { label: "Fabric options", items: ["PP", "Nylon", "Polyester"] },
    quoteItem: "housing size (or bag size number), micron rating and ring type",
    images: ["02-pp-nylon-filter-bags-1", "03-pp-nylon-filter-bags-2"],
  },
  {
    slug: "sparkler-filter-pads",
    category: "liquid-filtration",
    name: "Sparkler Filter Pads",
    description: "Filter pads cut to fit the horizontal plates of sparkler filters, for polishing liquids to a clear finish.",
    usedIn: "sparkler filters in edible oil, chemical, pharmaceutical and food processes",
    options: ["cut to your plate diameter and centre hole"],
    materials: { label: "Material options", items: ["Cellulose", "PP", "Polyester"] },
    quoteItem: "plate diameter, centre hole size and number of plates",
    images: ["11-sparkler-filter-pads-white", "29-sparkler-filter-pads-2"], // 29 REPLACE in brief
  },

  /* ---------------- 5.4 Dryer & Mill Bags ---------------- */
  {
    slug: "fbd-bags",
    category: "dryer-mill-bags",
    name: "FBD Bags",
    description:
      "Filter bags for fluid bed dryers and processors that hold back fine powder and granules while letting air flow freely, so drying stays efficient and product loss stays low.",
    usedIn: "fluid bed dryers and fluid bed processors in pharmaceutical and chemical plants",
    options: ["made to your dryer's size", "single and multi-finger designs", "anti-static fabric"],
    materials: { label: "Fabric options", items: ["Polyester", "Nylon", "PP", "Anti-static"] },
    quoteItem: "dryer model/capacity and bag dimensions",
    images: ["05-fbd-bags-new"], // client photo (sent in chat 2026-12-14)
    keyPage: {
      seo: {
        title: "FBD Bags | Fluid Bed Dryer Filter Bag Manufacturer | Riddhi Fabrics Vapi",
        description:
          "Fluid bed dryer (FBD) and fluid bed processor bags made to size, with anti-static fabric options, for pharma and chemical plants.",
      },
    },
  },
  {
    slug: "rvd-filter-bags",
    category: "dryer-mill-bags",
    name: "RVD Filter Bags",
    description:
      "Filter bags for rotary vacuum dryers that keep fine powder inside the dryer while moisture and solvent vapours are drawn out.",
    usedIn: "rotary vacuum dryers in pharmaceutical and chemical plants",
    options: ["made to your dryer's filter size"],
    materials: { label: "Fabric options", items: ["Polyester", "PP", "PTFE"] },
    quoteItem: "dryer capacity and filter bag dimensions",
    images: ["24-rvd-filter-bags-white"], // client photo (sent in chat 2026-12-14)
  },
  {
    slug: "rcvd-filter-bags",
    category: "dryer-mill-bags",
    name: "RCVD Filter Bags",
    description:
      "Filter bags for rotary cone vacuum dryers that keep product inside the cone while letting vapours and air pass through safely during drying.",
    usedIn: "rotary cone vacuum dryers in pharmaceutical and chemical plants",
    options: ["made to your dryer's filter size"],
    materials: { label: "Fabric options", items: ["Polyester", "PP", "PTFE"] },
    quoteItem: "dryer capacity and filter bag dimensions",
    images: ["23-rcvd-filter-bags-white"], // client photo (sent in chat 2026-12-14)
  },
  {
    slug: "jet-mill-filter-bags",
    category: "dryer-mill-bags",
    name: "Jet Mill Filter Bags",
    description: "Filter bags for jet mills that capture ultra-fine powder without restricting airflow, so you keep more product.",
    usedIn: "jet mills and micronizers in pharmaceutical and chemical plants",
    options: ["made to your mill's bag size"],
    materials: { label: "Fabric options", items: ["Polyester", "PP"] },
    quoteItem: "mill model and bag dimensions",
    images: ["22-jet-mill-filter-bags-white"], // client photo (sent in chat 2026-12-14)
  },
  {
    slug: "pulverizer-balloon-filter-bags",
    category: "dryer-mill-bags",
    name: "Pulverizer Balloon Filter Bags",
    description:
      "Large balloon-style bags for pulverizers and grinding mills, giving a big filter area to capture fine dust while keeping air moving.",
    usedIn: "pulverizers and grinding mills",
    options: ["made to your pulverizer's outlet size"],
    materials: { label: "Fabric options", items: ["Polyester", "Cotton", "PP"] },
    quoteItem: "pulverizer model and outlet size",
    images: ["09-pulverizer-balloon-filter-bags-white"], // client photo (sent in chat 2026-12-14)
  },

  /* ---------------- 5.5 Dust Collection ---------------- */
  {
    slug: "dust-collector-bags",
    category: "dust-collection",
    name: "Dust Collector Bags",
    description:
      "Filter bags for bag houses and pulse-jet dust collectors that capture fine dust efficiently, fit your cages properly and keep air moving.",
    usedIn: "dust collectors in chemical, pharmaceutical, carbon black, fertiliser and other plants",
    options: ["made to your cage diameter and length", "snap-band, ring and other top fittings"],
    materials: { label: "Fabric options", items: ["Polyester", "PP", "PTFE", "Glass Fiber", "Anti-static"] },
    quoteItem: "bag diameter and length, top fitting type and operating temperature",
    // Main: client white studio shot of bags and cage (sent in chat 2026-12-14). 2nd: three bags cropped out of a
    // web screenshot in the client's "last Changes" document (scripts/prepare-last-changes-photos.mjs)
    images: ["06-dust-collector-bags-cage-hd", "06-dust-collector-bags-trio-white"],
    keyPage: {
      seo: {
        title: "Dust Collector Bags Manufacturer in Vapi | Bag Filters | Riddhi Fabrics",
        description:
          "Dust collector filter bags for bag houses and pulse-jet dust collectors, made to your cage size in polyester, PP, PTFE and glass fiber.",
      },
    },
  },
  {
    slug: "sfd-dust-collector-bags",
    category: "dust-collection",
    name: "SFD Dust Collector Bags",
    description:
      "Made for Spin Flash Dryers (SFD), our SFD Dust Collector Bags catch fine dried powder cleanly while letting hot exhaust air pass through safely. Custom-stitched from strong Polyester, Polypropylene, Nomex, and Antistatic fabrics with reinforced seams and ring tops, they handle continuous heat and pulse-jet cleaning without tearing. Tailored to your exact dryer dimensions, they're ideal for chemical, pharmaceutical, pigment, agrochemical, and food drying plants.",
    materials: { label: "Fabric options", items: ["Polyester", "PP", "Nomex", "Anti-static"] },
    quoteItem: "dryer model, bag diameter and length, and operating temperature",
    images: ["sfd-dust-collector-bags-hd"], // client white studio shot (sent in chat 2026-12-14)
  },
  {
    slug: "ptfe-filter-bags",
    category: "dust-collection",
    name: "PTFE (Teflon) Filter Bags",
    description:
      "For the toughest duty. PTFE filter bags handle high temperatures and resist almost all acids, alkalis and solvents, so they last where other fabrics fail.",
    usedIn:
      "high-temperature and corrosive dust collection and process filtration in chemical, carbon black and other industries",
    options: ["made to your bag size and fitting"],
    materials: { label: "Fabric options", items: ["PTFE", "PTFE-coated"] },
    quoteItem: "bag dimensions, operating temperature and gas/process chemistry",
    images: ["07-ptfe-filter-bags-white"], // client photo (sent in chat 2026-12-14)
    keyPage: {
      seo: {
        title: "PTFE (Teflon) Filter Bags | High-Temperature & Chemical Duty | Riddhi Fabrics",
        description: "PTFE (Teflon) filter bags for high-temperature and chemically aggressive filtration, made to size in Vapi.",
      },
    },
  },
  {
    slug: "glass-fiber-filter-bags",
    category: "dust-collection",
    name: "Glass Fiber Filter Bags",
    description: "Filter bags made for high-temperature gas and flue filtration, with strong dimensional stability at high heat.",
    usedIn: "high-temperature dust and flue gas filtration, including carbon black",
    options: ["made to your bag size and fitting"],
    materials: { label: "Fabric options", items: ["Glass Fiber (with PTFE treatment where required)"] },
    quoteItem: "bag dimensions and operating temperature",
    images: ["08-glass-fiber-filter-bags-hd"], // client photo (sent in chat 2026-12-14)
  },
  {
    slug: "membrane-filter-bags",
    category: "dust-collection",
    name: "Membrane Filter Bags",
    description:
      "Filter bags laminated with a PTFE membrane that catches ultra-fine dust on the surface instead of letting it clog the fabric, for easy cleaning and steady airflow.",
    usedIn: "fine and sticky dust applications in pharmaceutical, chemical and carbon black plants",
    options: ["made to your bag size and fitting"],
    materials: { label: "Fabric options", items: ["Polyester or Glass Fiber base with PTFE membrane"] },
    quoteItem: "bag dimensions, operating temperature and dust type",
    images: ["28-membrane-filter-bags-white"], // client photo (sent in chat 2026-12-14)
  },

  /* ---------------- 5.6 Allied Products ---------------- */
  {
    slug: "pp-pleated-cartridge-filters",
    category: "allied-products",
    name: "PP Pleated Cartridge Filters",
    description: "Polypropylene cartridge filters with pleated media for a large filter area and long service life.",
    usedIn: "cartridge housings in chemical, water treatment, pharmaceutical and food processes",
    options: ["standard lengths and micron ratings"],
    quoteItem: "cartridge length, end cap type and micron rating",
    // 12 = white studio shot (scripts/process-allied-images.py); -soft = client document photo on its
    // soft grey background, shown edge to edge (scripts/prepare-last-changes-photos.mjs, 2026-12-14)
    images: ["12-pp-pleated-cartridge-filters", "12-pp-pleated-cartridge-filters-soft"],
  },
  {
    slug: "pp-woven-cartridge-filters",
    category: "allied-products",
    name: "PP Woven Cartridge Filters",
    description: "Polypropylene yarn-wound cartridge filters that trap sand, rust and dirt throughout their depth.",
    usedIn: "pre-filtration of water and process liquids",
    options: ["standard lengths and micron ratings"],
    quoteItem: "cartridge length and micron rating",
    // 20 (client white studio shot, 2026-12-14) first: 19 is on a purple backdrop with the cartridge cut off.
    images: ["20-pp-woven-cartridge-filters-hd", "19-pp-woven-cartridge-filters-1"],
  },
  {
    slug: "lint-free-cloths",
    category: "allied-products",
    name: "Lint-Free Cloths",
    description: "Strong, reusable cloths for cleaning machines and surfaces without leaving fibres behind.",
    usedIn: "equipment cleaning and maintenance in pharmaceutical, chemical and food plants",
    quoteItem: "size and quantity",
    images: ["13-lint-free-cloths-white"],
  },
  {
    slug: "hdpe-filter-cloth",
    category: "allied-products",
    name: "HDPE Filter Cloth",
    description:
      "Woven from strong high-density polyethylene yarn, our HDPE Filter Cloth separates solids from liquids cleanly with uniform mesh openings and steady flow rates. Best suited for filtering crystalline materials, its smooth surface releases crystals easily without clogging, while resisting acids, alkalis, and tearing. Available in rolls or custom-cut sizes across various mesh ratings, it's ideal for fertilizer, chemical, sugar, salt, and water treatment plants.",
    materials: { label: "Fabric options", items: ["HDPE"] },
    quoteItem: "size and quantity",
    images: ["hdpe-filter-cloth-hd"],
  },
  {
    slug: "bolting-cloth",
    category: "allied-products",
    name: "Bolting Cloth",
    description:
      "Woven with uniform, precise mesh openings, our Bolting Cloth separates powders and liquids cleanly by exact particle size. Made from strong, flexible Nylon and Polyester monofilament yarns, it resists wear, moisture, and stretching during high-speed sifting and straining. Available in rolls or custom-cut sizes across wide micron and mesh counts, it's ideal for adhesive, flour milling, pharmaceutical, chemical, paint, and food processing plants.",
    materials: { label: "Fabric options", items: ["Nylon", "Polyester"] },
    quoteItem: "size and quantity",
    images: ["bolting-cloth-hd"],
  },
];

/* ---------------- helpers ---------------- */

export const productsInCategory = (category: CategorySlug) => products.filter((p) => p.category === category);

export const keyProducts = products.filter((p) => p.keyPage);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Anchor link to a product's section on its category page */
export const productAnchorHref = (p: Product) => `/products/${p.category}#${p.slug}`;

/** Key page link if the product has one, otherwise the category anchor */
export const productHref = (p: Product) => (p.keyPage ? `/products/${p.category}/${p.slug}` : productAnchorHref(p));

export const productImageAlt = (p: Product, index = 0) =>
  `${p.name} - Riddhi Fabrics, Vapi${index > 0 ? ` (photo ${index + 1})` : ""}`;

/** Products overview page (brief §4) */
export const productsOverview = {
  seo: {
    title: "Filter Bags, Filter Press Cloth & Centrifuge Bags | Riddhi Fabrics, Vapi",
    description:
      "Filter press cloth, centrifuge bags, Nutsche, candle and leaf filter bags, FBD and dryer bags, dust collector, PTFE and glass fiber bags, made to measure in Vapi.",
  },
  h1: "Filter Media, Made to Measure",
  intro:
    "Every product is cut and stitched at our Vapi unit to your equipment's dimensions, in the fabric your process needs. No minimum order quantity.",
  materials: ["Polypropylene (PP)", "Polyester", "Nylon", "Cotton", "PTFE", "Glass Fiber", "Anti-static fabrics"],
  fabricGuideLink: { label: "Not sure which fabric? See our Fabric Guide →", href: "/fabric-guide" },
};

/** "What to send for a quote" box (brief §5.0) – the size item comes from each product. */
export const quoteChecklist = (quoteItem: string) => [
  quoteItem,
  "equipment make (if known)",
  "material currently used",
  "process temperature and pH",
  "quantity",
  "a photo of your current bag or cloth",
];
