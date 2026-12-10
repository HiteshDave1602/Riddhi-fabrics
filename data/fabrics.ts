import type { SeoMeta } from "./types";

/** Fabric Selection Guide (brief §7). Text in **double asterisks** renders bold. */

export const fabricGuideSeo: SeoMeta = {
  title: "Filter Fabric Selection Guide | PP vs Polyester vs Nylon vs PTFE | Riddhi Fabrics",
  description:
    "How to choose filter fabric: a simple guide to PP, polyester, nylon, cotton, PTFE and glass fiber filter media for chemical resistance and temperature.",
};

export type Rating = "Excellent" | "Good" | "Fair" | "Poor";

/** Used for cloth constructions (Monofilament, Mono Multi) whose limits come from the yarn they are woven from. */
export const BASE_YARN = "Depends on base yarn";
export type FabricValue = Rating | typeof BASE_YARN;

export interface FabricRow {
  fabric: string;
  acid: FabricValue;
  alkali: FabricValue;
  temp: string;
  usedFor: string;
}

export const fabricGuide = {
  h1: "Choosing the Right Filter Fabric",
  intro:
    "The right filter fabric depends on your process chemistry, temperature, particle size and equipment. Here's a quick guide to the materials we work with. For your exact process, our team will recommend the right fabric and thickness after studying your requirements.",

  comparison: {
    title: "Material Comparison",
    columns: ["Fabric", "Acid resistance", "Alkali resistance", "Temperature (approx.)", "Typically used for"],
    rows: [
      {
        fabric: "Polypropylene (PP)",
        acid: "Excellent",
        alkali: "Excellent",
        temp: "Up to ~90 °C",
        usedFor: "Chemical slurries, ETP sludge, filter press and centrifuge duty",
      },
      {
        fabric: "Polyester",
        acid: "Good",
        alkali: "Fair",
        temp: "Up to ~150 °C",
        usedFor: "General process filtration, FBD and dryer bags, dust collection",
      },
      {
        fabric: "Nylon",
        acid: "Poor",
        alkali: "Good",
        temp: "Up to ~110 °C",
        usedFor: "Alkaline processes, abrasive products, mesh filter bags",
      },
      {
        fabric: "Cotton",
        acid: "Poor",
        alkali: "Fair",
        temp: "Up to ~90 °C",
        usedFor: "Edible oil and general low-cost filtration",
      },
      {
        fabric: "PTFE (Teflon)",
        acid: "Excellent",
        alkali: "Excellent",
        temp: "Up to ~260 °C",
        usedFor: "Aggressive chemicals and high-temperature duty",
      },
      {
        fabric: "Glass Fiber",
        acid: "Fair",
        alkali: "Poor",
        temp: "Up to ~260 °C",
        usedFor: "High-temperature gas and flue filtration",
      },
      {
        fabric: "PP Multifilament",
        acid: "Excellent",
        alkali: "Excellent",
        temp: "Up to ~90 °C",
        usedFor: "Fine particle retention in filter press and centrifuge duty",
      },
      // TODO: provisional values, confirm with client (Bhavin Naik) before launch.
      {
        fabric: "Monofilament",
        acid: "Good",
        alkali: "Good",
        temp: "Up to ~90 °C",
        usedFor: "Easy cake release and easy cleaning, in filter press, centrifuge and liquid filtration",
      },
      // TODO: provisional values, confirm with client (Bhavin Naik) before launch.
      {
        fabric: "Mono Multi",
        acid: "Good",
        alkali: "Good",
        temp: "Up to ~90 °C",
        usedFor: "Balance of cake release and fine particle retention",
      },
      {
        fabric: "Ryton (PPS)",
        acid: "Excellent",
        alkali: "Excellent",
        temp: "Up to ~190 °C",
        usedFor: "High-temperature, chemically aggressive dust collector bags",
      },
      {
        fabric: "Nomex (aramid)",
        acid: "Poor",
        alkali: "Fair",
        temp: "Up to ~200 °C",
        usedFor: "Heat-resistant dust collection",
      },
    ] satisfies FabricRow[],
    constructionNote:
      "Monofilament and Mono Multi describe how the cloth is woven. Values shown are typical for PP and polyester based cloth; limits depend on the base yarn.",
    note: "Values are general guidance. Final selection depends on your actual process conditions.",
  },

  specialOptions: {
    title: "Special options:",
    items: [
      "**Anti-static fabrics:** for solvent and explosive-dust environments in centrifuge, FBD and dust collector bags",
      "**PTFE membrane:** for surface filtration of ultra-fine dust with easy cleaning",
    ],
  },

  beyond: {
    title: "Beyond the Material",
    items: [
      "**Construction:** monofilament, multifilament and spun yarns filter differently. Monofilament releases cake easily; multifilament and spun fabrics capture finer particles. Needle felts are used for dust and liquid bags.",
      "**Thickness and weight:** the right thickness balances clear filtrate with good flow. This is where process knowledge makes the biggest difference to your yield.",
      "**Finishing:** heat-setting, calendering and singeing improve stability, cake release and cleaning.",
      "**Fit:** even the right fabric fails if it doesn't fit. That's why we make every piece to your equipment's dimensions.",
    ],
  },

  problems: {
    title: "Common Problems We Solve",
    columns: ["Problem", "What it usually means"],
    rows: [
      { problem: "Filter cloth or bag blinds (clogs) quickly", meaning: "Fabric too tight for the particle size, or the wrong construction" },
      { problem: "Cloudy filtrate", meaning: "Fabric too open for the particles" },
      { problem: "Cake sticks to the cloth", meaning: "Wrong surface finish or yarn type for the product" },
      { problem: "Bag or cloth tears early", meaning: "Wrong material for the chemistry or temperature, or a poor fit" },
      { problem: "Leakage around edges or seams", meaning: "Inaccurate dimensions or weak seams" },
    ],
  },

  ctaBox: {
    text: "**Facing one of these problems?** Tell us about your process and we'll recommend the right fabric.",
    button: "Book a Process Consultation",
  },
};
