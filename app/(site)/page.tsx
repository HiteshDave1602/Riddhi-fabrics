import { homeSeo, industriesBlock, intro, productsBlock } from "@/data/home";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { WhyRiddhi } from "@/components/home/WhyRiddhi";
import { NumbersStrip } from "@/components/home/NumbersStrip";
import { ClientLogos } from "@/components/home/ClientLogos";
import { UspStrip } from "@/components/sections/UspStrip";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { FaqList } from "@/components/sections/FaqList";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BrochureButton } from "@/components/ui/BrochureButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { faqs } from "@/data/faq";

export const metadata = pageMetadata(homeSeo, "/");

/** Home (brief §1). The pre-footer CTA band follows via app/(site)/layout.tsx. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      {/* 1.1 Hero */}
      <Hero />

      {/* 1.2 USP strip, directly under the hero */}
      <UspStrip overlap headingLevel="h2" />

      {/* 1.3 Intro */}
      <Section tone="white" className="pt-16! sm:pt-20!">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
          <SectionHeading title={intro.title} />
          <div>
            <div className="prose-body text-base leading-relaxed text-grey sm:text-lg">
              {intro.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <Button href={intro.button.href} variant="secondary" iconRight="arrow-right" className="mt-8">
              {intro.button.label}
            </Button>
          </div>
        </div>
      </Section>

      {/* 1.4 How we work */}
      <ProcessStrip tone="tint" />

      {/* 1.5 Product categories */}
      <Section tone="white">
        <SectionHeading title={productsBlock.title} intro={productsBlock.intro} />
        <div className="mt-12">
          <CategoryGrid />
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={productsBlock.button.href} variant="secondary" iconRight="arrow-right">
            {productsBlock.button.label}
          </Button>
          <BrochureButton variant="outline" />
        </div>
      </Section>

      {/* 1.6 Industries */}
      <Section tone="offwhite">
        <SectionHeading title={industriesBlock.title} />
        <div className="mt-12">
          <IndustryGrid />
        </div>
        <div className="mt-10">
          <Button href={industriesBlock.button.href} variant="outline" iconRight="arrow-right">
            {industriesBlock.button.label}
          </Button>
        </div>
      </Section>

      {/* 1.7 Why Riddhi */}
      <WhyRiddhi />

      {/* 1.8 Numbers */}
      <NumbersStrip />

      {/* Our Clients logo wall */}
      <ClientLogos />

      {/* 1.9 FAQ, then the CTA band (layout) */}
      <FaqList tone="white" />
    </>
  );
}
