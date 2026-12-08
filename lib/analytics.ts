/**
 * GA4 event helper (brief §8.2). Safe to call when GA is not configured:
 * it does nothing unless NEXT_PUBLIC_GA_ID is set and gtag has loaded.
 */
export type GaEvent = "generate_lead" | "click_whatsapp" | "click_call" | "download_brochure";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: GaEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}
