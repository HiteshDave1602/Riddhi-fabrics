import { about, aboutSeo } from "@/data/about";
import { pageMetadata } from "@/lib/metadata";
import { factorySlots, getImage } from "@/lib/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { WovenPattern } from "@/components/ui/WovenPattern";
import { Gallery } from "@/components/media/Gallery";
import Image from "next/image";

export const metadata = pageMetadata(aboutSeo, "/about");

/** About Us (brief §2). */
export default function AboutPage() {
  const { story, whatWeDo, leadership, values, unit } = about;
  // Portraits are optional (§2.3): show them only if both have been supplied.
  const showPortraits = leadership.people.every((p) => getImage(p.imageKey));

  return (
    <>
      <PageHeader title={about.h1} crumbs={[{ label: "About Us" }]} />

      {/* 2.1 Our story */}
      <Section tone="offwhite">
        {/* Decorative background: fine cloth weave, woven-bar motif, soft leaf glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgb(11 79 44 / 0.045) 0 1px, transparent 1px 7px), repeating-linear-gradient(90deg, rgb(11 79 44 / 0.045) 0 1px, transparent 1px 7px)",
            maskImage: "radial-gradient(ellipse 70% 80% at 15% 40%, #000 0%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 15% 40%, #000 0%, transparent 75%)",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[32rem] rounded-full bg-leaf/10 blur-3xl" />
        <WovenPattern tone="light" cols={4} rows={4} className="absolute -bottom-24 -left-28 -z-10 w-[22rem] sm:w-[28rem]" />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          <div>
            <SectionHeading title={story.title} />
            <span aria-hidden="true" className="mt-8 block font-heading text-6xl font-bold text-brand/25 before:content-['1985'] sm:text-7xl" />
          </div>
          <div className="prose-body text-base leading-relaxed text-grey sm:text-lg">
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* 2.2 What we do */}
      <Section tone="tint">
        <SectionHeading title={whatWeDo.title} intro={whatWeDo.lead} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {whatWeDo.items.map((it) => (
            <li key={it.title} className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-7">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand text-white">
                <Icon name={it.icon} className="size-6" />
              </span>
              <p className="mt-5 leading-relaxed text-grey">
                <strong className="block font-heading text-lg font-semibold text-charcoal">{it.title}</strong>
                {it.text}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl border-l-4 border-leaf pl-5 text-base leading-relaxed text-charcoal sm:text-lg">{whatWeDo.closing}</p>
      </Section>

      {/* 2.3 Leadership */}
      <Section tone="white">
        <SectionHeading title={leadership.title} />
        <ul className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
          {leadership.people.map((p) => {
            const portrait = getImage(p.imageKey);
            return (
            <li key={p.name} className="flex h-full flex-col items-start gap-6 rounded-[var(--radius-card)] border border-line bg-offwhite p-6 sm:flex-row sm:p-8 md:flex-col xl:flex-row">
              {showPortraits && portrait && (
                // Identical 4:5 frame for every portrait: 320px max (mobile, centred),
                // 220px (tablet), 280 × 350px (desktop). Cropped from the top so faces stay in.
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] shrink-0 overflow-hidden rounded-2xl bg-offwhite sm:mx-0 sm:w-[220px] lg:w-[280px]">
                  <Image
                    src={portrait.src}
                    alt={`${p.name}, ${p.role}, Riddhi Fabrics`}
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 220px, 320px"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div className="w-full min-w-0 flex-1">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 font-heading text-sm font-semibold tracking-wide text-leaf-600 uppercase">{p.role}</p>
                <p className="mt-4 leading-relaxed text-grey">{p.text}</p>
              </div>
            </li>
            );
          })}
        </ul>
      </Section>

      {/* 2.4 Our values */}
      <Section tone="offwhite">
        <SectionHeading title={values.title} />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {values.items.map((v, i) => (
            <li key={v.title} className="relative overflow-hidden rounded-[var(--radius-card)] bg-white p-7 shadow-card">
              <span className="absolute top-0 left-7 h-1.5 w-14 rounded-b-full bg-leaf" aria-hidden="true" />
              <span className="font-heading text-sm font-semibold text-leaf-600">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-grey">{v.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 2.5 Our unit */}
      <Section tone="white">
        <SectionHeading title={unit.title} intro={unit.text} />
        <div className="mt-10">
          <Gallery items={factorySlots.gallery.map((key, i) => ({ imageKey: key, alt: unit.galleryAlt[i] }))} />
        </div>
      </Section>
    </>
  );
}
