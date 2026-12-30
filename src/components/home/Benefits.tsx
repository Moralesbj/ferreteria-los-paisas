import { Boxes, Handshake, HardHat } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const icon = "size-8";

const benefits: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <Handshake aria-hidden="true" strokeWidth={1.75} className={icon} />, title: "Atención cercana", text: "Cuéntanos qué vas a arreglar o construir y te orientamos." },
  { icon: <Boxes aria-hidden="true" strokeWidth={1.75} className={icon} />, title: "Variedad de productos", text: "Doce categorías, de la obra gris a los acabados." },
  { icon: <HardHat aria-hidden="true" strokeWidth={1.75} className={icon} />, title: "Soluciones para tus proyectos", text: "Para el maestro de obra, la finca y la casa." },
  { icon: <WhatsAppIcon className="size-7" />, title: "Pedidos fáciles por WhatsApp", text: "Arma tu lista, envíala y te confirmamos." },
];

export function Benefits() {
  return (
    <section aria-label="Por qué comprar con nosotros" className="bg-sun py-14 lg:py-16">
      <ul className="container-page grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon, title, text }, index) => (
          <li key={title}>
            <Reveal delay={index * 0.07} className="flex items-start gap-4 lg:flex-col">
              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-navy text-sun">{icon}</span>
              <span>
                <span className="font-rotulo block text-2xl leading-tight font-extrabold">{title}</span>
                <span className="mt-1 block text-pretty">{text}</span>
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
