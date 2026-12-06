import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { business } from "@/config/business";
import { whatsappLink } from "@/lib/whatsapp";

/** Floating WhatsApp button on every page, plus a call shortcut on small screens. */
export function FloatingContact() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <a
        href={business.phone.href}
        className="grid size-12 place-items-center rounded-full bg-ink text-cream shadow-lg shadow-ink/25 transition-transform hover:-translate-y-0.5 md:hidden"
        aria-label={`Call ${business.phone.display}`}
      >
        <Phone className="size-5" aria-hidden="true" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-14 items-center gap-2 rounded-full bg-whatsapp pl-4 pr-4 text-ink shadow-xl shadow-ink/20 transition-[transform,padding] duration-300 hover:-translate-y-0.5 sm:pr-5"
        aria-label="Enquire on WhatsApp (opens in a new tab)"
      >
        <span className="relative grid place-items-center">
          <span aria-hidden="true" className="absolute inline-flex size-9 animate-ping rounded-full bg-white/40 [animation-duration:2.6s]" />
          <WhatsAppIcon className="relative size-6" />
        </span>
        <span className="hidden text-sm font-semibold sm:inline">Enquire on WhatsApp</span>
      </a>
    </div>
  );
}
