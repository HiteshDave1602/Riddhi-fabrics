import type { IconName, SeoMeta } from "./types";

/** Home page copy (brief §1). */

export const homeSeo: SeoMeta = {
  title: "Filter Bag & Filter Cloth Manufacturer in Vapi, Gujarat | Riddhi Fabrics",
  description:
    "Custom filter press cloth, centrifuge bags, Nutsche bags, FBD bags and dust collector bags, made in Vapi since 1985. No minimum order. Urgent delivery in 2–3 days.",
};

export const hero = {
  eyebrow: "INDUSTRIAL FILTRATION SOLUTIONS · GIDC VAPI · SINCE 1985",
  h1: "Filter Fabrics Made for Your Process. Delivered at Speed.",
  sub: "Custom filter bags and filter cloth for chemical, pharma and effluent treatment plants, backed by 41 years of filtration experience. No minimum order. Urgent orders delivered in as little as 2–3 days.",
  imageAlt: "Filter fabric on the cutting floor at the Riddhi Fabrics unit, GIDC Vapi",
};

/** USP strip – shared by Home (§1.2) and the key product pages (§5.0). */
export const usps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "clock",
    title: "Urgent orders in 2–3 days",
    text: "We're based in Vapi and know the market, so we move fast when your plant can't wait.",
  },
  { icon: "box", title: "No minimum order", text: "One bag or a full set, we make it." },
  {
    icon: "flask",
    title: "Practical solutions, not just supply",
    text: "Tell us what's going wrong on your line. We'll make the filter that fixes it, standard or custom.",
  },
  { icon: "needle", title: "Made in-house", text: "Cutting and stitching all done at our Vapi unit." },
];

export const intro = {
  title: "Solving Filtration Problems Since 1985",
  paragraphs: [
    "Riddhi Fabrics was founded in 1985 by Mr. Harshad Naik in Vapi, at the heart of Gujarat's chemical industry. Today, led by M.D. & CEO Mr. Bhavin Naik, our team of 25 makes filter bags and filter cloth for plants that can't afford downtime.",
    "We don't sell off a shelf. We start with your process (temperature, pH, product characteristics and equipment) and recommend the fabric and thickness that filters your product best. The aim: cleaner filtration, smoother operation and a better production yield.",
  ],
  button: { label: "Our Story", href: "/about" },
};

/** "How we work" – shared by Home (§1.4) and the key product pages (§5.0). */
export const processStrip = {
  title: "From Your Process to the Right Filter",
  steps: [
    {
      n: "01",
      title: "We understand your process first",
      text: "On a call, at our office, or at your plant if needed, we study your equipment, product and operating conditions.",
    },
    {
      n: "02",
      title: "We recommend the right fabric",
      text: "Material, construction and thickness are matched to your temperature, pH and product.",
    },
    {
      n: "03",
      title: "We make it to fit",
      text: "Raw fabric is cut and stitched at our Vapi unit to your exact equipment size.",
    },
    { n: "04", title: "We deliver, fast", text: "On-time delivery, with urgent orders in as little as 2–3 days." },
  ],
  button: { label: "See Our Process", href: "/our-process" },
};

export const productsBlock = {
  title: "Our Products",
  intro: "Filter media made to measure for your equipment, in the fabric your process needs.",
  button: { label: "View All Products", href: "/products" },
};

export const industriesBlock = {
  title: "Industries We Serve",
  button: { label: "Explore Industries", href: "/industries" },
};

export const whyRiddhi = {
  title: "Why Plants Choose Riddhi Fabrics",
  imageAlt: "Filter bag being stitched at the Riddhi Fabrics unit in Vapi",
  points: [
    {
      lead: "Speed you can count on.",
      text: "With 41 years in Vapi's market, we know where to source and how to deliver. Urgent orders in as little as 2–3 days.",
    },
    { lead: "No minimum order quantity.", text: "Need one replacement bag for a breakdown? We'll make it." },
    {
      lead: "Consultation, not just supply.",
      text: "Our M.D. & CEO, Mr. Bhavin Naik, personally studies your process to recommend the right fabric and thickness.",
    },
    {
      lead: "Better filtration, better yield.",
      text: "The right fabric improves filtration and helps you get more good product from every batch.",
    },
    { lead: "Exact fit, every time.", text: "Made to your equipment's dimensions, so it fits first time." },
    {
      lead: "One team, start to finish.",
      text: "Consultation, sourcing, cutting, stitching and delivery, all handled by us.",
    },
  ],
};

export const numbers = [
  { value: "1985", label: "Founded" },
  { value: "25", label: "Team members" },
  { value: "2–3 days", label: "Urgent order delivery" },
  { value: "0", label: "Minimum order quantity" },
];
