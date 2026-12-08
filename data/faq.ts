/** FAQ (brief §10) – shown on Home (above the CTA band) and on Contact, with FAQPage schema. */

export interface Faq {
  q: string;
  a: string;
}

export const faqTitle = "Frequently Asked Questions";

export const faqs: Faq[] = [
  {
    q: "Do you have a minimum order quantity?",
    a: "No. We make single pieces as well as full sets, so you can order exactly what you need.",
  },
  {
    q: "How fast can you deliver?",
    a: "Urgent orders can be delivered in as little as 4–5 days. Standard timelines depend on the product, fabric and quantity, and we'll confirm them with your quote.",
  },
  {
    q: "Do you manufacture the fabric?",
    a: "We source quality raw filter fabrics and do all cutting, stitching and welding in-house at our Vapi unit. This lets us choose the best fabric for each process rather than being limited to one mill's range.",
  },
  {
    q: "Can you visit our plant?",
    a: "Yes. Our M.D. & CEO visits customer plants to understand the process (temperature, pH, product and equipment) before recommending the right fabric and thickness.",
  },
  {
    q: "Can you make a replacement for our existing bag or cloth?",
    a: "Yes. Share the dimensions or a photo of your current bag or cloth, and tell us about any problems you've had with it. We'll recommend a matching or improved replacement.",
  },
  {
    q: "Which fabrics do you work with?",
    a: "Polypropylene (PP), polyester, nylon, cotton, PTFE and glass fiber, including anti-static and PTFE-membrane options, chosen based on your process conditions.",
  },
  {
    q: "Which areas do you serve?",
    a: "We're based in GIDC Vapi and focus on Gujarat's industrial belt, where we can serve customers fastest. We also supply plants outside Gujarat.",
  },
];
