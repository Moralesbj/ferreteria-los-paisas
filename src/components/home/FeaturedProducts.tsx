"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { store } from "@/config/store";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function FeaturedProducts({ products, categories }: { products: Product[]; categories: Category[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const names = new Map(categories.map(({ slug, name }) => [slug, name]));

  function scroll(direction: 1 | -1) {
    rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.8, behavior: "smooth" });
  }

  const arrow = "grid size-12 place-items-center rounded-lg border-2 border-white/40 transition-colors hover:border-sun hover:bg-sun hover:text-navy";

  return (
    <section aria-label="Productos destacados" className="pegboard overflow-hidden py-16 text-white lg:py-24">
      <div className="container-page">
        <SectionTitle
          tone="light"
          title="Lo que más sale del mostrador"
          description={
            store.demoMode
              ? "Selección de muestra: estas ofertas y etiquetas son ejemplos, no promociones vigentes."
              : "Recomendados y promociones de la ferretería."
          }
          action={
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => scroll(-1)} aria-label="Ver destacados anteriores" className={arrow}>
                <ChevronLeft aria-hidden="true" className="size-6" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Ver más destacados" className={arrow}>
                <ChevronRight aria-hidden="true" className="size-6" />
              </button>
            </div>
          }
        />
        <ul
          ref={rail}
          className="no-scrollbar -mx-4 -my-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-4 sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:-mx-10 lg:scroll-px-10 lg:gap-6 lg:px-10"
        >
          {products.map((product) => (
            <li key={product.id} className="w-[68vw] max-w-72 shrink-0 snap-start lg:w-[19.25rem] lg:max-w-none">
              <ProductCard product={product} categoryName={names.get(product.category) ?? ""} sizes="(min-width: 1024px) 308px, 288px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
