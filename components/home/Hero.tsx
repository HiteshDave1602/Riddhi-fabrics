import Image from "next/image";
import Link from "next/link";
import { hero } from "@/data/home";
import { RFQ_PATH } from "@/data/site";
import { factorySlots, getImage } from "@/lib/images";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { WovenPattern } from "@/components/ui/WovenPattern";
import { ContactChooser } from "@/components/layout/ContactChooser";

/**
 * Home hero (brief §1.1). Background = factory photo (public/images/factory/hero.*)
 * under a dark green overlay; until the photo is added, a dark panel with the weave motif.
 */
export function Hero() {
  const img = getImage(factorySlots.hero);

  return (
    <section className="relative isolate overflow-hidden bg-forest text-offwhite">
      {img ? (
        <>
          <Image src={img.src} alt={hero.imageAlt} fill priority quality={55} sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/88 to-forest/55" />
        </>
      ) : (
        <>
          <WovenPattern tone="dark" cols={6} rows={5} className="absolute top-1/2 -right-40 -z-10 w-[42rem] -translate-y-1/2 lg:-right-10 lg:w-[48rem]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/85 to-transparent" />
        </>
      )}

      <div className="container-site pt-16 pb-32 sm:pt-20 sm:pb-36 lg:pt-28 lg:pb-44">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="accent-rule hidden sm:block" aria-hidden="true" />
            <p className="eyebrow text-[0.7rem] leading-relaxed text-leaf-300 sm:text-xs">{hero.eyebrow}</p>
          </div>
          <h1 className="mt-5 text-[2.15rem] leading-[1.12] font-bold text-white sm:text-5xl lg:text-[3.6rem]">{hero.h1}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-offwhite/85 sm:text-lg">{hero.sub}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={RFQ_PATH} className={buttonClass("primary", "lg")}>
              Request a Quote
            </Link>
            <ContactChooser
              mode="whatsapp"
              placement="bottom"
              align="start"
              location="hero"
              triggerClassName={buttonClass("outline-light", "lg", "w-full sm:w-auto")}
            >
              <Icon name="whatsapp" className="size-5 text-whatsapp" />
              WhatsApp Us
            </ContactChooser>
          </div>
        </div>
      </div>
    </section>
  );
}
