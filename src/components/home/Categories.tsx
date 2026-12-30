import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types/category";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Una tarjeta doble por fila, alternando de lado, para cerrar filas de cuatro. */
const wideCards = new Set([0, 5, 6, 11]);

export function Categories({ categories }: { categories: Category[] }) {
  return (
    <section id="categorias" className="scroll-mt-16 bg-white py-16 lg:py-24">
      <div className="container-page">
        <SectionTitle title="Encuentra por categoría" description="Desde el primer bulto de cemento hasta el último tornillo." />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {categories.map((category, index) => {
            const wide = wideCards.has(index);
            return (
              <li key={category.slug} className={wide ? "lg:col-span-2" : ""}>
                <Reveal delay={(index % 4) * 0.05}>
                  <Link
                    href={`/categoria/${category.slug}`}
                    className="group relative isolate flex h-52 flex-col justify-end overflow-hidden rounded-2xl p-3.5 text-white shadow-card transition-shadow duration-300 hover:shadow-lift sm:h-64 sm:p-5 lg:h-72"
                  >
                    <SafeImage
                      src={category.image}
                      alt=""
                      sizes={wide ? "(min-width: 1024px) 640px, 50vw" : "(min-width: 1024px) 320px, 50vw"}
                      className="-z-20 transition-transform duration-700 ease-tape group-hover:scale-110"
                    />
                    <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/55 to-navy/5" />
                    <span className="absolute inset-0 -z-10 bg-navy/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="flex items-end justify-between gap-3">
                      <span className="min-w-0">
                        <span className="font-rotulo block text-[1.375rem] leading-[1.05] font-extrabold text-balance sm:text-3xl">
                          {category.name}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] leading-snug text-white/90 sm:text-base">{category.description}</span>
                      </span>
                      <span className="hidden size-11 shrink-0 place-items-center rounded-lg bg-white/20 transition duration-300 group-hover:bg-sun group-hover:text-navy sm:grid">
                        <ArrowRight aria-hidden="true" className="size-5" />
                      </span>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-sun transition-transform duration-500 ease-tape group-hover:scale-x-100" />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
