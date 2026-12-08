import type { SeoMeta } from "./types";

/** About Us (brief §2). Text in **double asterisks** renders bold. */

export const aboutSeo: SeoMeta = {
  title: "About Riddhi Fabrics | Filter Bag Manufacturer in Vapi Since 1986",
  description:
    "Founded in 1986 by Mr. Harshad Naik and led by M.D. & CEO Mr. Bhavin Naik, Riddhi Fabrics makes custom filter bags and cloth in GIDC Vapi with a team of 25.",
};

export const about = {
  h1: "Four Decades of Filtration Know-How",

  story: {
    title: "Our Story",
    paragraphs: [
      "Riddhi Fabrics began in 1986, when Mr. Harshad Naik started supplying filter fabrics to the growing industries of Vapi. Over four decades, the business has grown alongside Gujarat's chemical and pharmaceutical belt, learning how different processes, products and machines behave, and what each one needs from its filter media.",
      "Today, Riddhi Fabrics is led by Mr. Bhavin Naik, M.D. & CEO, who carries that experience forward with a hands-on approach. Before recommending anything, he visits the customer's plant, studies the process and works out exactly what the filter needs to do. With a team of 25 at our GIDC Vapi unit, we turn that understanding into filter bags and cloth that fit perfectly and perform reliably.",
      "Our main focus is Gujarat's industrial belt, where we can serve customers fastest. We also supply plants outside Gujarat.",
    ],
  },

  whatWeDo: {
    title: "What We Do",
    lead: "We source quality raw filter fabrics and convert them in-house into finished filter media:",
    items: [
      { icon: "filter-press" as const, title: "Cutting", text: "to exact equipment dimensions" },
      { icon: "needle" as const, title: "Stitching", text: "for strong, leak-free seams" },
      { icon: "flame" as const, title: "Welding", text: "for sealed edges and fittings where the application needs it" },
    ],
    closing:
      "Because we aren't tied to a single mill, we choose the fabric that best suits each process, not just whatever we happen to produce.",
  },

  leadership: {
    title: "Leadership",
    people: [
      {
        name: "Mr. Harshad Naik",
        role: "Founder",
        imageKey: "people/harshad-naik",
        text: "Started Riddhi Fabrics in 1986 and built its reputation for reliable supply in Vapi's industrial market.",
      },
      {
        name: "Mr. Bhavin Naik",
        role: "M.D. & CEO",
        imageKey: "people/bhavin-naik",
        text: "Leads Riddhi Fabrics today and personally handles process consultation: visiting customer plants, studying operating conditions and recommending the right fabric for each application.",
      },
    ],
  },

  values: {
    title: "Our Values",
    items: [
      { title: "Understand first", text: "We study your process before we recommend anything." },
      { title: "Deliver fast", text: "Your plant runs on time, so we do too." },
      { title: "Fit for purpose", text: "Every piece is made for the equipment and process it serves." },
    ],
  },

  unit: {
    title: "Our Unit at GIDC Vapi",
    text: "Our facility at 4th Phase, GIDC Vapi, handles the cutting, stitching and welding of filter media. Located in one of India's largest chemical clusters, we're close to the plants we serve, which is how we deliver urgent orders in days, not weeks.",
    // Alt text for /public/images/factory/gallery-1 … gallery-8, in order (see scripts/prepare-factory-photos.mjs)
    galleryAlt: [
      "Riddhi Fabrics unit building, 4th Phase, GIDC Vapi",
      "Filter bag being stitched at the Riddhi Fabrics unit, Vapi",
      "Industrial sewing machine stitching filter cloth at Riddhi Fabrics, Vapi",
      "Close-up of a filter bag seam being stitched at Riddhi Fabrics, Vapi",
      "Automated cutting machine cutting filter fabric at Riddhi Fabrics, Vapi",
      "Filter cloth with stitched feed holes at Riddhi Fabrics, Vapi",
      "Cutting head cutting filter fabric to size at Riddhi Fabrics, Vapi",
      "Filter fabric on the cutting table at the Riddhi Fabrics unit, GIDC Vapi",
    ],
  },
};
