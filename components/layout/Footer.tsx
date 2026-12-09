import Image from "next/image";
import Link from "next/link";
import { footerCompany, footerProducts } from "@/data/nav";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { WovenPattern } from "@/components/ui/WovenPattern";
import { BrochureButton } from "@/components/ui/BrochureButton";
import { buttonClass } from "@/components/ui/Button";
import { ContactChooser } from "./ContactChooser";

/** Footer – brief §12, as written. */
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-forest pb-20 text-offwhite/80 md:pb-0" data-track-location="footer">
      <WovenPattern tone="dark" className="absolute -right-24 -bottom-32 -z-10 w-[28rem]" />

      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.3fr_1fr_0.8fr_1.3fr] lg:gap-10 lg:py-20">
        {/* Column 1 */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label={`${site.name} – home`} className="inline-block">
            <Image
              src="/images/brand/logo-on-dark.png"
              alt={`${site.name} – ${site.tagline}`}
              width={903}
              height={1060}
              sizes="160px"
              className="h-auto w-36"
            />
          </Link>
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed">{site.footer.about}</p>
        </div>

        {/* Column 2: Products */}
        <nav aria-labelledby="footer-products">
          <h2 id="footer-products" className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
            Products
          </h2>
          <span className="accent-rule mt-3 mb-5 block" aria-hidden="true" />
          <ul className="space-y-2.5 text-[0.95rem]">
            {footerProducts.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <BrochureButton variant="link-light" className="text-[0.95rem]!" />
            </li>
          </ul>
        </nav>

        {/* Column 3: Company */}
        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
            Company
          </h2>
          <span className="accent-rule mt-3 mb-5 block" aria-hidden="true" />
          <ul className="space-y-2.5 text-[0.95rem]">
            {footerCompany.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Column 4: Contact */}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">Contact</h2>
          <span className="accent-rule mt-3 mb-5 block" aria-hidden="true" />
          <address className="space-y-3.5 text-[0.95rem] not-italic">
            <p className="flex gap-3">
              <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-leaf" />
              <span>
                {site.address.lines[0]}
                <br />
                {site.address.lines[1]}
              </span>
            </p>
            {site.phones.map((p) => (
              <p key={p.tel} className="flex gap-3">
                <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-leaf" />
                <a href={`tel:${p.tel}`} className="transition-colors hover:text-white">
                  {p.display}
                </a>
              </p>
            ))}
            <p className="flex gap-3">
              <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-leaf" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                {site.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Icon name="hours" className="mt-0.5 size-5 shrink-0 text-leaf" />
              <span>{site.hours}</span>
            </p>
          </address>
          <div className="mt-6">
            <ContactChooser
              mode="whatsapp"
              placement="top"
              align="start"
              location="footer"
              triggerClassName={buttonClass("whatsapp", "md")}
            >
              <Icon name="whatsapp" className="size-5" />
              WhatsApp
            </ContactChooser>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center gap-2 py-6 text-center text-xs text-offwhite/60 sm:text-[0.8rem] lg:flex-row lg:items-center lg:justify-between lg:text-left">
          <p>{site.footer.copyright}</p>
          <p>GSTIN: {site.gstin}</p>
          <p>
            {site.footer.credit.prefix}{" "}
            <a
              href={site.footer.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-semibold text-offwhite/80 underline-offset-4 transition-colors hover:text-white hover:underline hover:decoration-leaf focus-visible:text-white focus-visible:underline focus-visible:decoration-leaf"
            >
              {site.footer.credit.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
