import { Suspense } from "react";
import { contactPage, contactSeo, rfq } from "@/data/contact";
import { faqs } from "@/data/faq";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { FaqList } from "@/components/sections/FaqList";
import { RfqForm } from "@/components/forms/RfqForm";
import { RfqFormFromUrl } from "@/components/forms/RfqFormFromUrl";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMetadata(contactSeo, "/contact");

/**
 * Contact & Request a Quote (brief §8). Lives outside app/(site), so it has
 * no pre-footer CTA band (brief §0.4). FAQ + FAQPage schema (brief §10).
 */
export default function ContactPage() {
  // Keyless Google Maps embed: exact pin once site.geo is set, otherwise the 4th Phase GIDC area.
  // Swap for the Google Business Profile embed once it's live (brief §8.1).
  const mapQuery = site.geo ? `${site.geo.latitude},${site.geo.longitude}` : site.address.mapQuery;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=${site.geo ? 16 : 15}&output=embed`;

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHeader title={contactPage.h1} intro={contactPage.intro} crumbs={[{ label: "Contact" }]} />

      <section className="bg-offwhite py-14 sm:py-20" data-track-location="contact_page">
        <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-10">
          {/* 8.1 Contact details */}
          <div className="flex flex-col gap-6">
            <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold">{site.name}</h2>
              <span className="accent-rule mt-4 block" aria-hidden="true" />
              <address className="mt-6 space-y-5 not-italic">
                <p className="flex gap-3.5 leading-relaxed text-grey">
                  <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-leaf-600" />
                  <span>
                    {site.address.lines[0]}
                    <br />
                    {site.address.lines[1]}
                  </span>
                </p>
                {site.phones.map((p) => (
                  <div key={p.tel} className="flex gap-3.5">
                    <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-leaf-600" />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <a href={`tel:${p.tel}`} className="font-medium text-charcoal hover:text-brand">
                        {p.display}
                      </a>
                      <a
                        href={p.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp/15 px-3 py-1 text-sm font-medium text-whatsapp-dark hover:bg-whatsapp/25"
                      >
                        <Icon name="whatsapp" className="size-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
                <p className="flex gap-3.5">
                  <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-leaf-600" />
                  <a href={`mailto:${site.email}`} className="font-medium text-charcoal hover:text-brand">
                    {site.email}
                  </a>
                </p>
                <p className="flex gap-3.5 text-grey">
                  <Icon name="hours" className="mt-0.5 size-5 shrink-0 text-leaf-600" />
                  {site.hours}
                </p>
              </address>
            </div>

            <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
              <iframe
                src={mapSrc}
                title={contactPage.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-[4/3] w-full border-0 lg:aspect-square"
              />
            </div>
          </div>

          {/* 8.2 RFQ form */}
          <div id="rfq" className="scroll-mt-24 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card sm:p-8 lg:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">{rfq.title}</h2>
            <span className="accent-rule mt-4 mb-6 block" aria-hidden="true" />
            <Suspense fallback={<RfqForm />}>
              <RfqFormFromUrl />
            </Suspense>
          </div>
        </div>
      </section>

      <FaqList tone="white" />
    </>
  );
}
