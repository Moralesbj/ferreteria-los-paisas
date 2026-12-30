import { MapPin, Navigation } from "lucide-react";
import { directionsUrl, mapEmbedUrl, store } from "@/config/store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Location() {
  const { neighborhood, city, region, country } = store.address;

  return (
    <section id="ubicacion" className="scroll-mt-16 bg-white py-16 lg:py-24">
      <Reveal className="container-page">
        <div className="grid overflow-hidden rounded-2xl bg-navy text-white shadow-lift lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <h2 className="font-rotulo text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
              Estamos en el barrio El&nbsp;Carmen
            </h2>
            <address className="mt-6 flex items-start gap-3 text-lg not-italic">
              <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0 text-sun" />
              <span>
                <strong>{store.name}</strong>
                <br />
                {neighborhood}, {city}
                <br />
                {region}, {country}
              </span>
            </address>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href={directionsUrl} variant="sun">
                <Navigation aria-hidden="true" className="size-5" /> Cómo llegar
              </ButtonLink>
              <ButtonLink href={generalInquiryUrl} variant="outline-light">
                <WhatsAppIcon /> Escríbenos
              </ButtonLink>
            </div>
          </div>
          <div className="relative min-h-80 bg-mist lg:min-h-112">
            <iframe
              src={mapEmbedUrl}
              title={`Mapa de ${city}, ${region}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
        {!store.maps.embedUrl && (
          <p className="mt-3 text-sm text-navy/70">
            El mapa muestra el municipio. Si necesitas el punto exacto del local, escríbenos por WhatsApp.
          </p>
        )}
      </Reveal>
    </section>
  );
}
