/**
 * "Our Clients" logo wall on the Home page.
 * Logos: public/images/clients/<slug>.webp, made by scripts/prepare-client-logos.mjs
 * from the client-supplied files in _source/client-logos/. Order = the order supplied.
 */
export type Client = { name: string; slug: string; width: number; height: number };

export const clientsBlock = {
  eyebrow: "TRUSTED BY INDUSTRY",
  title: "Our Clients",
  intro: "Chemical, pharmaceutical, agrochemical and textile manufacturers across India rely on Riddhi Fabrics for their filtration media.",
};

export const clients: Client[] = [
  { name: "Valiant Organics Limited", slug: "valiant-organics", width: 424, height: 168 },
  { name: "Punagri Organics & Lifesciences", slug: "punagri", width: 459, height: 168 },
  { name: "Aarti Industries", slug: "aarti-industries", width: 437, height: 168 },
  { name: "Aarti Drugs Ltd.", slug: "aarti-drugs", width: 239, height: 168 },
  { name: "Ascent Group of Companies", slug: "ascent", width: 418, height: 168 },
  { name: "Calibre Chemicals", slug: "calibre", width: 473, height: 168 },
  { name: "Pidilite", slug: "pidilite", width: 323, height: 168 },
  { name: "Growel", slug: "growel", width: 247, height: 168 },
  { name: "Aarti Pharmalabs", slug: "aarti-pharmalabs", width: 421, height: 168 },
  { name: "Indo Count", slug: "indo-count", width: 171, height: 168 },
  { name: "IPG", slug: "ipg", width: 167, height: 168 },
  { name: "Keva", slug: "keva", width: 199, height: 168 },
  { name: "Alok Industries Limited", slug: "alok-industries", width: 528, height: 101 },
  { name: "Mangalam", slug: "mangalam", width: 163, height: 168 },
  { name: "Micas", slug: "micas", width: 143, height: 168 },
  { name: "R3 Crop Care Pvt. Ltd.", slug: "r3-crop-care", width: 528, height: 107 },
];
