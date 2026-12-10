import Image from "next/image";
import { clients, clientsBlock } from "@/data/clients";
import { Section, SectionHeading } from "@/components/ui/Section";

/** "Our Clients" logo wall (Home). Logos keep their own colours on white cards. */
export function ClientLogos() {
  return (
    <Section tone="offwhite" aria-labelledby="clients-heading">
      <SectionHeading
        eyebrow={clientsBlock.eyebrow}
        title={<span id="clients-heading">{clientsBlock.title}</span>}
        intro={clientsBlock.intro}
        align="center"
        className="mx-auto"
      />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {clients.map((c) => (
          <li
            key={c.slug}
            className="flex h-24 items-center justify-center rounded-[var(--radius-card)] border border-line bg-white px-4 py-4 transition-shadow hover:shadow-[0_10px_28px_-18px_rgb(7_63_32/0.45)] sm:h-28 sm:px-6"
          >
            <Image
              src={`/images/clients/${c.slug}.webp`}
              alt={c.name}
              width={c.width}
              height={c.height}
              sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
              className="h-auto max-h-14 w-auto max-w-full object-contain sm:max-h-16"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
