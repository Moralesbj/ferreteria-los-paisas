import { MapPin } from "lucide-react";
import { store } from "@/config/store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function AnnouncementBar() {
  return (
    <div className="h-9 border-b border-white/15 bg-navy text-[0.8125rem] text-white">
      <div className="container-page flex h-full items-center justify-between gap-4">
        <p className="flex items-center gap-1.5 whitespace-nowrap">
          <MapPin aria-hidden="true" className="size-3.5 text-sun" />
          {store.address.city}, {store.address.region}
        </p>
        <p className="hidden text-white/85 lg:block">Calidad, herramientas y soluciones para tus proyectos</p>
        <a
          href={generalInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full items-center gap-1.5 font-semibold whitespace-nowrap transition-colors hover:text-sun"
        >
          <WhatsAppIcon className="size-3.5" />
          <span>
            <span className="max-[449px]:hidden">Escríbenos por </span>WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
