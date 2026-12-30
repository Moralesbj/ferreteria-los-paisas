"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { store } from "@/config/store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { TapeMeasure } from "@/components/ui/TapeMeasure";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
// Importada (no por ruta de texto) para que la dirección cambie con el archivo
// y nunca se muestre una versión vieja guardada en caché.
import banner from "../../../public/images/hero/hero.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reducedMotion ? "0%" : "14%"]);

  return (
    <section ref={ref} className="bg-navy text-white">
      {/* El banner ya trae logo y textos: se ve completo, sin velo encima.
          En celular se muestra la mitad derecha, donde está el logo. */}
      <div className="relative aspect-4/3 overflow-hidden sm:aspect-2048/768">
        <motion.div style={{ y }} className="absolute inset-0">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease }}
          >
            <Image
              src={banner}
              alt={`${store.name}, ${store.address.neighborhood}, ${store.address.city}. Construye, repara y mejora con nosotros.`}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 640px) 100vw, 200vw"
              className="object-cover object-right"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative bg-navy">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="container-page grid items-center gap-6 py-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12 lg:py-10"
        >
          <div>
            <h1 className="font-rotulo text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[0.95] font-black tracking-tight text-balance uppercase">
              Todo lo que necesitas para construir tus proyectos
            </h1>
            <p className="mt-3 max-w-2xl text-pretty text-white/90 sm:text-lg">
              Encuentra herramientas, materiales y soluciones para tu hogar, construcción y trabajo diario.
              En Ferretería Los Paisas estamos para ayudarte.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink href="/productos" variant="sun" size="lg">Explorar productos</ButtonLink>
            <ButtonLink href={generalInquiryUrl} variant="outline-light" size="lg">
              <WhatsAppIcon /> Consultar por WhatsApp
            </ButtonLink>
          </div>
        </motion.div>
        <TapeMeasure />
      </div>
    </section>
  );
}
