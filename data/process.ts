import type { SeoMeta } from "./types";

/** Our Process (brief §3). Text in **double asterisks** renders bold. */

export const processSeo: SeoMeta = {
  title: "Our Process | On-Site Filtration Consultation & Custom Filter Bags | Riddhi Fabrics",
  description:
    "We visit your plant, study your process and recommend the right filter fabric and thickness, then cut and stitch it to fit. Urgent orders delivered quickly.",
};

export interface ProcessStep {
  n: number;
  title: string;
  /** Paragraph(s) before the list */
  text?: string;
  list?: string[];
  /** Show the cutting / stitching photos (step 4) */
  photos?: boolean;
}

export const processPage = {
  h1: "We Start With Your Process, Not a Catalogue",
  intro:
    "The right filter fabric depends on what you're filtering, how and at what temperature. That's why every Riddhi Fabrics order starts with understanding your plant.",

  steps: [
    {
      n: 1,
      title: "We understand your process first",
      text: "On a call, at our office, or at your plant if needed, we study how your filtration works. We look at:",
      list: [
        "Operating **temperature**",
        "**pH** and the chemical nature of the slurry, liquid or gas",
        "**Product characteristics:** particle size, solids content, stickiness, abrasiveness",
        "Required **product quality** and filtrate clarity",
        "Your **equipment:** type, make, size and current filter media",
        "Current **problems:** blinding, tearing, leakage, poor cake release, slow filtration",
      ],
    },
    {
      n: 2,
      title: "Fabric recommendation",
      text: "Based on this study, we recommend the fabric material, construction and **exact thickness** that will filter your product best, helping you improve filtration performance and production yield.",
    },
    {
      n: 3,
      title: "Sourcing the right raw fabric",
      text: "We source the recommended raw fabric from trusted manufacturers. Since we're not tied to one mill, the choice is made for your process.",
    },
    {
      n: 4,
      title: "Cutting and stitching in-house",
      text: "At our Vapi unit, the fabric is cut to your equipment's exact dimensions, then stitched into finished bags or cloth.",
      photos: true,
    },
    {
      n: 5,
      title: "Delivery",
      text: "Standard orders are delivered on schedule. **Urgent orders can be delivered quickly.**",
    },
    {
      n: 6,
      title: "Repeat orders made easy",
      text: "We keep your sizes and fabric details on record, so the next order is just a call or WhatsApp message away.",
    },
  ] satisfies ProcessStep[],

  photoAlt: {
    cutting: "Laser cutting machine cutting filter cloth to size at Riddhi Fabrics, Vapi",
    stitching: "Filter bag seam being stitched on an industrial sewing machine at Riddhi Fabrics, Vapi",
  },

  highlight:
    "**No minimum order quantity.** Whether you need one bag for a breakdown or a full set for a new machine, we'll make it.",

  cta: { label: "Book a Process Consultation" },
};
