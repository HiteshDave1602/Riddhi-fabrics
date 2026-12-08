import { ContactChooser } from "./ContactChooser";
import { Icon } from "@/components/ui/Icon";

/** Floating WhatsApp button, bottom right (brief §0.4). Desktop/tablet; phones use the sticky bar. */
export function FloatingWhatsApp() {
  return (
    <div className="fixed right-6 bottom-6 z-40 hidden md:block">
      <ContactChooser
        mode="whatsapp"
        placement="top"
        align="end"
        location="floating_button"
        ariaLabel="Chat with us on WhatsApp"
        triggerClassName="group inline-flex size-15 items-center justify-center rounded-full bg-whatsapp text-white shadow-float ring-4 ring-white/70 transition-transform hover:scale-105"
      >
        <Icon name="whatsapp" className="size-8" />
      </ContactChooser>
    </div>
  );
}
