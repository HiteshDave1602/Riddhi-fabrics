import { PreFooterCta } from "@/components/layout/PreFooterCta";

/**
 * All pages except Contact live in this route group, so they get the
 * pre-footer CTA band (brief §0.4). The (site) folder does not appear in URLs.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <PreFooterCta />
    </>
  );
}
