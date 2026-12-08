import { whyRiddhi } from "@/data/home";
import { factorySlots } from "@/lib/images";
import { SmartImage } from "@/components/media/SmartImage";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";

/** "Why Plants Choose Riddhi Fabrics" – image left, list right (brief §1.7). */
export function WhyRiddhi() {
  return (
    <Section tone="white">
      <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          {/* leaf accent bar echoing the logo weave */}
          <span aria-hidden="true" className="absolute -top-3 -left-3 hidden h-24 w-3 rounded-full bg-leaf lg:block" />
          <SmartImage
            imageKey={factorySlots.why}
            alt={whyRiddhi.imageAlt}
            ratio="4/3"
            fit="cover"
            placeholderLabel="Stitching close-up"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="rounded-[var(--radius-card)] lg:aspect-auto lg:h-full lg:min-h-[32rem]"
          />
        </div>
        <div className="lg:py-4">
          <SectionHeading title={whyRiddhi.title} />
          <ul className="mt-8 space-y-5">
            {whyRiddhi.points.map((p) => (
              <li key={p.lead} className="flex gap-4">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf-600">
                  <Icon name="check" className="size-4" strokeWidth={2.5} />
                </span>
                <p className="leading-relaxed text-grey">
                  <strong className="font-semibold text-charcoal">{p.lead}</strong> {p.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
