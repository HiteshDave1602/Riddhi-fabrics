import Link from "next/link";
import { site, RFQ_PATH } from "@/data/site";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { WovenPattern } from "@/components/ui/WovenPattern";
import { ContactChooser } from "./ContactChooser";

/** Pre-footer CTA band – every page except Contact (brief §0.4). */
export function PreFooterCta() {
  return (
    <section aria-labelledby="cta-band-title" className="relative isolate overflow-hidden bg-forest text-offwhite">
      <WovenPattern tone="dark" className="absolute top-1/2 -right-16 -z-10 w-[24rem] -translate-y-1/2 sm:w-[30rem] lg:right-0" />
      <WovenPattern tone="dark" cols={3} rows={3} className="absolute -top-28 -left-28 -z-10 hidden w-64 lg:block" />
      <div className="container-site py-16 sm:py-20">
        <div className="max-w-2xl">
          <span className="accent-rule mb-6 block" aria-hidden="true" />
          <h2 id="cta-band-title" className="text-2xl leading-tight font-semibold text-white sm:text-3xl lg:text-4xl">
            {site.ctaBand.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-offwhite/80 sm:text-lg">{site.ctaBand.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={RFQ_PATH} className={buttonClass("primary", "lg")}>
              Request a Quote
            </Link>
            <ContactChooser
              mode="whatsapp"
              placement="top"
              align="start"
              location="cta_band"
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
