import { faqs, faqTitle } from "@/data/faq";
import { Section, SectionHeading } from "@/components/ui/Section";

/**
 * FAQ (brief §10) as native <details> accordions – works without JavaScript.
 * FAQPage schema is added alongside in Phase 6.
 */
export function FaqList({ tone = "white" }: { tone?: "white" | "offwhite" | "tint" }) {
  return (
    <Section tone={tone} id="faq">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-16">
        <SectionHeading title={faqTitle} />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 font-heading text-[1.05rem] font-medium text-charcoal transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="relative mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-leaf/60 text-leaf-600"
                >
                  <span className="absolute h-0.5 w-2.5 rounded-full bg-current" />
                  <span className="absolute h-2.5 w-0.5 rounded-full bg-current transition-transform group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pr-12 pb-5 leading-relaxed text-grey">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
