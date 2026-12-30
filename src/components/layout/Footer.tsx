import Link from "next/link";
import { MapPin } from "lucide-react";
import { directionsUrl, fullAddress, store } from "@/config/store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import type { Category } from "@/types/category";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "./Logo";

const linkStyle = "inline-flex min-h-9 items-center gap-2 text-white/80 transition-colors hover:text-sun";

export function Footer({ categories }: { categories: Category[] }) {
  const social = store.social.filter(({ url }) => url !== "");

  return (
    <footer className="pegboard text-white">
      <div aria-hidden="true" className="tape-ticks h-5" />
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_2fr_1.3fr] lg:gap-16">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-white/80">{store.description}</p>
        </div>

        <nav aria-label="Categorías" className="md:order-last md:col-span-2 lg:order-none lg:col-span-1">
          <h2 className="font-rotulo mb-3 text-xl font-bold">Categorías</h2>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {categories.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={`/categoria/${slug}`} className={linkStyle}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-rotulo mb-3 text-xl font-bold">Visítanos o escríbenos</h2>
          <ul className="space-y-2">
            <li>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`${linkStyle} items-start!`}>
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sun" /> {fullAddress}
              </a>
            </li>
            <li>
              <a href={generalInquiryUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                <WhatsAppIcon className="size-5 text-sun" /> Consultar por WhatsApp
              </a>
            </li>
          </ul>
          {social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {social.map(({ label, url }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={linkStyle}>{label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-5 text-sm text-white/70">
          © {new Date().getFullYear()} {store.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
