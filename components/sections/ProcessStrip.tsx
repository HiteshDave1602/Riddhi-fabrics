import { processStrip } from "@/data/home";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

type Tone = "tint" | "offwhite" | "white";

// ring around the step number matches the section background, so it "cuts" the connector line
const ring: Record<Tone, string> = { tint: "ring-tint", offwhite: "ring-offwhite", white: "ring-white" };

/** "From Your Process to the Right Filter" – 4 steps (brief §1.4), reused on key product pages (§5.0). */
export function ProcessStrip({ tone = "tint", showButton = true }: { tone?: Tone; showButton?: boolean }) {
  return (
    <Section tone={tone}>
      <SectionHeading title={processStrip.title} />
      <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span aria-hidden="true" className="absolute top-6 right-[12%] left-[4%] hidden h-px bg-leaf/50 lg:block" />
        {processStrip.steps.map((s) => (
          <li key={s.n} className="relative">
            <span
              className={`relative inline-flex h-12 min-w-[4.5rem] items-center justify-center rounded-full bg-brand px-5 font-heading text-lg font-semibold text-white ring-8 ${ring[tone]}`}
            >
              {s.n}
            </span>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-grey">{s.text}</p>
          </li>
        ))}
      </ol>
      {showButton && (
        <div className="mt-12">
          <Button href={processStrip.button.href} variant="outline" iconRight="arrow-right">
            {processStrip.button.label}
          </Button>
        </div>
      )}
    </Section>
  );
}
