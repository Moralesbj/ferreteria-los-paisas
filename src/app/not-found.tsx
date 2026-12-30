import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="pegboard text-white">
      <div className="container-page py-24 lg:py-36">
        <h1 className="font-rotulo max-w-2xl text-5xl leading-none font-black tracking-tight sm:text-7xl">Esta página no está en la estantería</h1>
        <p className="mt-4 max-w-lg text-lg text-white/85">El enlace cambió o el producto ya no está en el catálogo. Búscalo desde la lista completa.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/productos" variant="sun">Ver productos</ButtonLink>
          <ButtonLink href="/" variant="outline-light">Ir al inicio</ButtonLink>
        </div>
      </div>
    </div>
  );
}
