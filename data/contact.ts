import type { SeoMeta } from "./types";
import { categories } from "./categories";
import { productsInCategory } from "./products";

/** Contact & Request a Quote (brief §8). */

export const contactSeo: SeoMeta = {
  title: "Contact Riddhi Fabrics | Request a Quote | GIDC Vapi",
  description:
    "Request a quote for filter bags and filter cloth. Riddhi Fabrics, 4th Phase, GIDC Vapi. Call or WhatsApp +91 98254 87227 / +91 93744 19111.",
};

export const contactPage = {
  h1: "Let's Solve Your Filtration Requirement",
  intro:
    "Call, WhatsApp or send us your requirement below. For urgent replacements, WhatsApp is fastest: just send a photo of your current bag or cloth.",
  mapTitle: "Map: Riddhi Fabrics, 4th Phase, GIDC Vapi",
};

export const rfq = {
  title: "Request a Quote",
  submit: "Send Requirement",
  success:
    "Thank you! We've received your requirement and will get back to you shortly. For urgent orders, WhatsApp us on +91 98254 87227 or +91 93744 19111.",
  error:
    "Sorry, your requirement could not be sent. Please try again, or call / WhatsApp us on +91 98254 87227 or +91 93744 19111.",
  /** Shown under the Email field: the auto-reply confirmation goes to this address. */
  emailHint: "We'll send a confirmation of your enquiry to this address.",
  emailInvalid: "Please enter a valid email address, e.g. name@company.com.",
  placeholders: {
    equipment: "e.g. 800 × 800 mm plates, 36 plates / 48-inch top discharge centrifuge",
    process: "Temperature, pH, product, current problem",
  },
  industries: [
    "Pharmaceuticals & API",
    "Chemicals",
    "Dyes & Pigments",
    "Effluent Treatment",
    "Edible Oil",
    "Food Processing",
    "Fertilisers",
    "Carbon Black",
    "Other",
  ],
  /** Upload limits. Vercel's free functions accept ~4.5 MB per request, so photos are
   *  compressed in the browser and PDFs are capped at 4 MB. */
  upload: {
    accept: ".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf",
    maxInputBytes: 10 * 1024 * 1024, // brief: max 10 MB
    maxSendBytes: 4 * 1024 * 1024,
    hint: "JPG, PNG or PDF, max 10 MB. Photos are resized automatically; PDFs must be under 4 MB (send larger files on WhatsApp).",
  },
};

/** Special product values (pre-selected by ?product=…) */
export const PRODUCT_CONSULTATION = "process-consultation";
export const PRODUCT_NOT_SURE = "not-sure";

export interface ProductOption {
  value: string;
  label: string;
}

/** Grouped product dropdown: every product under its category, plus the two extra options. */
export const productOptionGroups: { label: string; options: ProductOption[] }[] = categories.map((c) => ({
  label: c.name,
  options: productsInCategory(c.slug).map((p) => ({ value: p.slug, label: p.name })),
}));

export const extraProductOptions: ProductOption[] = [
  { value: PRODUCT_CONSULTATION, label: "Process consultation" },
  { value: PRODUCT_NOT_SURE, label: "Not sure" },
];

const allOptions = [...extraProductOptions, ...productOptionGroups.flatMap((g) => g.options)];

/** Label for a product value, or undefined if the value isn't valid. */
export function productLabel(value: string): string | undefined {
  const opt = allOptions.find((o) => o.value === value);
  if (!opt) return undefined;
  const group = productOptionGroups.find((g) => g.options.includes(opt));
  return group ? `${opt.label} (${group.label})` : opt.label;
}
