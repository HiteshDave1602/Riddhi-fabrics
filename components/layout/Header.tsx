"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/data/nav";
import { site, RFQ_PATH } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/Button";
import { BrochureButton } from "@/components/ui/BrochureButton";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 transition-shadow ${
          scrolled ? "border-line shadow-[0_6px_24px_-16px_rgb(7_63_32/0.35)]" : "border-transparent"
        }`}
      >
        <div className="container-site flex h-[4.25rem] items-center justify-between gap-6 lg:h-20">
          <Link href="/" className="shrink-0" aria-label={`${site.name} – home`}>
            <Image
              src="/images/brand/logo-header.png"
              alt={`${site.name} – ${site.tagline}`}
              width={893}
              height={240}
              priority
              sizes="220px"
              className="h-10 w-auto lg:h-12"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {mainNav.map((item) =>
                item.children ? (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-haspopup="true"
                      className={`flex items-center gap-1 rounded-full px-3 py-2 text-[0.94rem] font-medium whitespace-nowrap transition-colors ${
                        isActive(pathname, item.href) ? "text-brand" : "text-charcoal hover:text-brand"
                      }`}
                    >
                      {item.label}
                      <Icon
                        name="chevron-down"
                        className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                      />
                    </Link>
                    <div className="invisible absolute top-full left-1/2 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-card">
                        <ul>
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-offwhite hover:text-brand ${
                                  isActive(pathname, c.href) ? "bg-offwhite text-brand" : "text-charcoal"
                                }`}
                              >
                                {c.label}
                                <Icon name="chevron-right" className="size-4 text-leaf" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-1 border-t border-line px-4 pt-3 pb-2">
                          <BrochureButton variant="link" />
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={`relative rounded-full px-3 py-2 text-[0.94rem] font-medium whitespace-nowrap transition-colors ${
                        isActive(pathname, item.href) ? "text-brand" : "text-charcoal hover:text-brand"
                      }`}
                    >
                      {item.label}
                      {isActive(pathname, item.href) && (
                        <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-leaf" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href={RFQ_PATH} className={buttonClass("primary", "sm", "max-sm:hidden lg:h-11 lg:px-6")}>
              Request a Quote
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-brand hover:bg-offwhite xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <Icon name={menuOpen ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu – rendered outside <header>: its backdrop-filter would trap position:fixed */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 top-[4.25rem] bottom-0 z-50 overflow-y-auto border-t border-line bg-white lg:top-20 xl:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-4 pb-28">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  onNavigate={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-3 font-heading text-lg font-medium ${
                    isActive(pathname, item.href) ? "text-brand" : "text-charcoal"
                  }`}
                >
                  {item.label}
                  <Icon name="chevron-right" className="size-5 text-leaf" />
                </Link>
                {item.children && (
                  <ul className="mb-3 grid gap-1 border-l-2 border-leaf/40 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onNavigate={() => setMenuOpen(false)}
                          className={`block py-1.5 text-[0.95rem] ${isActive(pathname, c.href) ? "text-brand" : "text-grey"}`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                    <li className="pt-1">
                      <BrochureButton variant="link" />
                    </li>
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link href={RFQ_PATH} onNavigate={() => setMenuOpen(false)} className={buttonClass("primary", "lg", "mt-6 w-full")}>
            Request a Quote
          </Link>
        </nav>
      </div>
    </>
  );
}
