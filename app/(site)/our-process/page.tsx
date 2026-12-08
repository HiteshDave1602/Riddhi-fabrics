import { processPage, processSeo } from "@/data/process";
import { rfqHref } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { factorySlots } from "@/lib/images";
import { Rich } from "@/lib/rich";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/media/SmartImage";

export const metadata = pageMetadata(processSeo, "/our-process");

/** Our Process (brief §3). */
export default function OurProcessPage() {
  return (
    <>
      <PageHeader title={processPage.h1} intro={processPage.intro} crumbs={[{ label: "Our Process" }]} />

      <Section tone="white">
        <ol className="relative mx-auto max-w-4xl">
          {/* timeline rail */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-px bg-leaf/40 sm:left-7" />
          {processPage.steps.map((s) => (
            <li key={s.n} className="relative pb-12 pl-18 last:pb-0 sm:pl-24">
              <span className="absolute top-0 left-0 inline-flex size-12 items-center justify-center rounded-full bg-brand font-heading text-lg font-semibold text-white ring-8 ring-white sm:size-14">
                {s.n}
              </span>
              <p className="eyebrow pt-1 text-leaf-600 sm:pt-2">Step {s.n}</p>
              <h2 className="mt-1.5 text-2xl font-semibold sm:text-[1.7rem]">{s.title}</h2>
              {s.text && (
                <p className="mt-4 text-base leading-relaxed text-grey sm:text-lg">
                  <Rich text={s.text} />
                </p>
              )}
              {s.list && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3 rounded-xl border border-line bg-offwhite px-4 py-3 text-[0.95rem] leading-relaxed text-grey">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-leaf-600" strokeWidth={2.5} />
                      <span>
                        <Rich text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {s.photos && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <SmartImage
                    imageKey={factorySlots.processCutting}
                    alt={processPage.photoAlt.cutting}
                    ratio="4/3"
                    fit="cover"
                    placeholderLabel="Cutting"
                    sizes="(min-width: 640px) 380px, 100vw"
                    className="rounded-2xl"
                  />
                  <SmartImage
                    imageKey={factorySlots.processStitching}
                    alt={processPage.photoAlt.stitching}
                    ratio="4/3"
                    fit="cover"
                    placeholderLabel="Stitching"
                    sizes="(min-width: 640px) 380px, 100vw"
                    className="rounded-2xl"
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* Highlight box + CTA */}
      <Section tone="tint">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-8 rounded-[var(--radius-card)] border-l-4 border-leaf bg-white p-7 shadow-card sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-5">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-leaf/15 text-brand">
              <Icon name="box" className="size-7" />
            </span>
            <p className="text-lg leading-relaxed text-grey">
              <Rich text={processPage.highlight} strongClassName="block font-heading text-xl font-semibold text-charcoal mb-1" />
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-4xl">
          <Button href={rfqHref("process-consultation")} size="lg" iconRight="arrow-right">
            {processPage.cta.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
