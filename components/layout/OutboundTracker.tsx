"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Sends click_whatsapp / click_call for every WhatsApp and tel: link on the site,
 * wherever it is rendered (brief §8.2). Uses one delegated listener.
 */
export function OutboundTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const location = a.closest<HTMLElement>("[data-track-location]")?.dataset.trackLocation ?? "page";
      if (href.startsWith("tel:")) {
        track("click_call", { phone_number: href.slice(4), link_location: location });
      } else if (href.includes("wa.me/")) {
        const number = href.match(/wa\.me\/(\d+)/)?.[1];
        track("click_whatsapp", { phone_number: number, link_location: location });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
