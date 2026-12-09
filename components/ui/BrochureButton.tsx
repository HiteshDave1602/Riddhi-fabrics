"use client";

import { site } from "@/data/site";
import { track } from "@/lib/analytics";
import { buttonClass } from "./Button";
import { Icon } from "./Icon";

type Variant = "outline" | "outline-light" | "secondary" | "link" | "link-light";

/**
 * Brochure download (brief §9). Until `site.brochure.available` is true it renders
 * a non-clickable "Brochure coming soon" label – never a link to a missing file.
 */
export function BrochureButton({
  variant = "outline",
  className = "",
  onClick,
}: {
  variant?: Variant;
  className?: string;
  /** Extra click handler, e.g. to close the menu the button sits in */
  onClick?: () => void;
}) {
  const { available, href, fileName } = site.brochure;
  const isLink = variant === "link" || variant === "link-light";
  const cls = isLink
    ? `inline-flex items-center gap-2 text-sm ${variant === "link-light" ? "text-offwhite/75 hover:text-white" : "text-grey hover:text-brand"} ${className}`
    : buttonClass(variant, "md", className);

  if (!available) {
    return (
      <span className={`${cls} cursor-default opacity-70 ${isLink ? "" : "pointer-events-none"}`} aria-disabled="true">
        <Icon name="download" className={isLink ? "size-4" : "size-5"} />
        Brochure coming soon
      </span>
    );
  }

  return (
    <a
      href={href}
      download={fileName}
      className={cls}
      onClick={() => {
        track("download_brochure", { file_name: fileName });
        onClick?.();
      }}
    >
      <Icon name="download" className={isLink ? "size-4" : "size-5"} />
      Download Brochure
    </a>
  );
}
