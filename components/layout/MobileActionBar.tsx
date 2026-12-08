import { ContactChooser } from "./ContactChooser";
import { Icon } from "@/components/ui/Icon";

/** Sticky WhatsApp + Call bar on phones (brief §0.3). */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <ContactChooser
          mode="whatsapp"
          placement="top"
          align="start"
          location="mobile_bar"
          triggerClassName="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp font-heading text-[0.95rem] font-semibold text-[#073F20]"
        >
          <Icon name="whatsapp" className="size-5" />
          WhatsApp
        </ContactChooser>
        <ContactChooser
          mode="call"
          placement="top"
          align="end"
          location="mobile_bar"
          triggerClassName="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand font-heading text-[0.95rem] font-semibold text-white"
        >
          <Icon name="phone" className="size-5" />
          Call
        </ContactChooser>
      </div>
    </div>
  );
}
