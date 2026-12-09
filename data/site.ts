/**
 * Company-wide details (brief §0.1, §0.2, §0.4, §8.1, §9, §12).
 * Edit here and every page, the footer, the schema and the WhatsApp/call
 * buttons update together.
 */

export interface Phone {
  /** Shown to visitors */
  display: string;
  /** Used in tel: links */
  tel: string;
  /** Label in the WhatsApp / call chooser */
  label: string;
  /** WhatsApp deep link with the pre-filled message (brief §0.4) */
  whatsapp: string;
}

export const site = {
  name: "Riddhi Fabrics",
  url: "https://riddhifabrics.com",
  tagline: "Industrial Filtration Solutions",
  brandLine: "Right Fabric. Right Fit. Right on Time.",
  foundingYear: 1985,
  founder: "Mr. Harshad Naik",
  md: "Mr. Bhavin Naik",
  teamSize: 25,

  email: "info@riddhifabrics.com",
  hours: "9:00 AM – 8:00 PM",
  /** schema.org opening hours */
  openingHours: { opens: "09:00", closes: "20:00" },
  /** The brief gives hours only (9 AM – 8 PM). Remove any day the unit is closed (e.g. "Sunday"). */
  openingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],

  address: {
    lines: ["A-1/5406, Opp. 66 KV GEB Sub Station,", "4th Phase, G.I.D.C., Vapi – 396195, Gujarat, India"],
    street: "A-1/5406, Opp. 66 KV GEB Sub Station, 4th Phase, G.I.D.C.",
    locality: "Vapi",
    region: "Gujarat",
    postalCode: "396195",
    country: "IN",
    /**
     * Keyless Google Maps embed. Google can't geocode the plot number and a search
     * including "Riddhi Fabrics" pins other similarly named businesses, so until `geo`
     * (or the Business Profile) is available the map shows the 4th Phase GIDC area.
     */
    mapQuery: "4th Phase, GIDC, Vapi, Gujarat 396195",
  },

  /** Add lat/long once confirmed (used in LocalBusiness schema). Leave null to omit. */
  geo: null as { latitude: number; longitude: number } | null,

  phones: [
    {
      display: "+91 98254 87227",
      tel: "+919825487227",
      label: "Sales 1",
      whatsapp: "https://wa.me/919825487227?text=Hello%20Riddhi%20Fabrics%2C%20I%20need%20a%20quote.",
    },
    {
      display: "+91 93744 19111",
      tel: "+919374419111",
      label: "Sales 2",
      whatsapp: "https://wa.me/919374419111?text=Hello%20Riddhi%20Fabrics%2C%20I%20need%20a%20quote.",
    },
  ] satisfies Phone[],

  gstin: "24AGMPN6083A1ZH",

  /**
   * Brochure (brief §9). Keep `available: false` until the PDF is placed at
   * /public/Riddhi-Fabrics-Brochure.pdf – buttons then show "Brochure coming soon".
   */
  brochure: {
    available: false,
    href: "/Riddhi-Fabrics-Brochure.pdf",
    fileName: "Riddhi-Fabrics-Brochure.pdf",
  },

  footer: {
    about: "Custom filter bags and filter cloth for process industries. Made in GIDC Vapi since 1985.",
    copyright: "© 2026 Riddhi Fabrics. All rights reserved.",
    /** Bottom-bar website credit: renders as "{prefix} {name}", with {name} linking to {url} (new tab). */
    credit: {
      prefix: "Website by",
      name: "Vrattiks",
      url: "https://vrattiks.io",
    },
  },

  /** Pre-footer CTA band (brief §0.4) */
  ctaBand: {
    title: "Need a replacement urgently?",
    text: "Send us a photo of your current filter bag or cloth, or your equipment size. We'll get back with the right fabric and a quote.",
  },
} as const;

export const RFQ_PATH = "/contact#rfq";

/** Link to the RFQ form with a product (or "process-consultation") pre-selected. */
export function rfqHref(product?: string) {
  return product ? `/contact?product=${encodeURIComponent(product)}#rfq` : RFQ_PATH;
}
