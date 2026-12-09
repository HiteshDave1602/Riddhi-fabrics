"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

type Mode = "whatsapp" | "call";

/**
 * A trigger that opens a small chooser with both sales numbers (brief §0.4).
 * Clicks on the links inside are tracked globally by <OutboundTracker>.
 */
export function ContactChooser({
  mode,
  placement = "top",
  align = "end",
  location,
  triggerClassName,
  children,
  ariaLabel,
}: {
  mode: Mode;
  placement?: "top" | "bottom";
  align?: "start" | "center" | "end";
  /** Where the chooser sits, sent with the GA event (e.g. "floating", "footer") */
  location: string;
  triggerClassName: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Always start closed if this component is hidden and shown again (e.g. React Activity)
  useLayoutEffect(() => () => setOpen(false), []);

  // Close on route change (the footer / floating buttons persist across pages)
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pos =
    (placement === "top" ? "bottom-full mb-3 " : "top-full mt-3 ") +
    (align === "end" ? "right-0" : align === "start" ? "left-0" : "left-1/2 -translate-x-1/2");

  return (
    <div ref={wrapRef} className="relative" data-track-location={location}>
      <button
        type="button"
        className={triggerClassName}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
      >
        {children}
      </button>

      {open && (
        <div
          id={panelId}
          className={`absolute z-[60] w-[17.5rem] animate-pop rounded-2xl border border-line bg-white p-2 text-charcoal shadow-float ${pos}`}
        >
          <p className="px-3 pt-2 pb-1.5 text-xs font-semibold tracking-wider text-grey uppercase">
            {mode === "whatsapp" ? "Chat on WhatsApp" : "Call us"}
          </p>
          <ul>
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a
                  href={mode === "whatsapp" ? p.whatsapp : `tel:${p.tel}`}
                  {...(mode === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-offwhite"
                  onClick={() => setOpen(false)}
                >
                  <span
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full ${
                      mode === "whatsapp" ? "bg-whatsapp text-white" : "bg-brand/10 text-brand"
                    }`}
                  >
                    <Icon name={mode === "whatsapp" ? "whatsapp" : "phone"} className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{p.label}</span>
                    <span className="text-sm text-grey">{p.display}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
