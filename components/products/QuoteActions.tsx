import Link from "next/link";
import { rfqHref } from "@/data/site";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ContactChooser } from "@/components/layout/ContactChooser";

/** "Get a Quote" (opens the RFQ form with this product pre-selected) + "WhatsApp" (brief §5.0). */
export function QuoteActions({ productSlug, onDark = false, location }: { productSlug: string; onDark?: boolean; location: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Link href={rfqHref(productSlug)} className={buttonClass("primary", "md")}>
        Get a Quote
      </Link>
      <ContactChooser
        mode="whatsapp"
        placement="top"
        align="start"
        location={location}
        triggerClassName={buttonClass(onDark ? "outline-light" : "outline", "md", "w-full sm:w-auto")}
      >
        <Icon name="whatsapp" className="size-5 text-whatsapp" />
        WhatsApp
      </ContactChooser>
    </div>
  );
}
