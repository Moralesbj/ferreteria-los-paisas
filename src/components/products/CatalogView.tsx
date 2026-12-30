"use client";

import { PackageOpen } from "lucide-react";
import { useMemo, useState } from "react";
import { defaultFilters, filterProducts } from "@/lib/filterProducts";
import { whatsappUrl } from "@/lib/whatsapp";
import { store } from "@/config/store";
import type { Category } from "@/types/category";
import type { Product, ProductFilterState } from "@/types/product";
import { Button, ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ProductFilters } from "./ProductFilters";
import { ProductGrid } from "./ProductGrid";

const PAGE_SIZE = 12;

export interface CatalogData {
  products: Product[];
  categories: Category[];
}

interface CatalogViewProps extends CatalogData {
  filters: ProductFilterState;
  onFiltersChange: (filters: ProductFilterState) => void;
}

export function CatalogView({ products, categories, filters, onFiltersChange }: CatalogViewProps) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const results = useMemo(() => filterProducts(products, categories, filters), [products, categories, filters]);

  function handleChange(next: ProductFilterState) {
    setVisible(PAGE_SIZE);
    onFiltersChange(next);
  }

  return (
    <div>
      <ProductFilters filters={filters} onChange={handleChange} categories={categories} />

      <p role="status" className="mt-4 mb-5 text-navy/75">
        {results.length === 1 ? "1 producto" : `${results.length} productos`}
      </p>

      {results.length > 0 ? (
        <>
          {/* La clave reinicia la entrada de tarjetas al cambiar de categoría. */}
          <ProductGrid key={filters.category ?? "todas"} products={results.slice(0, visible)} categories={categories} />
          {results.length > visible && (
            <div className="mt-10 text-center">
              <Button variant="outline" onClick={() => setVisible((count) => count + PAGE_SIZE)}>
                Mostrar más productos
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-card">
          <PackageOpen aria-hidden="true" className="mx-auto size-12" strokeWidth={1.5} />
          <h3 className="font-rotulo mt-4 text-3xl font-extrabold">No hay productos con esos filtros</h3>
          <p className="mx-auto mt-2 max-w-md text-navy/75">
            Quita algún filtro o pregúntanos por lo que buscas: puede que lo tengamos en el local.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={() => handleChange(defaultFilters)}>Limpiar filtros</Button>
            <ButtonLink
              variant="outline"
              href={whatsappUrl(`Hola, ${store.name}. Estoy buscando: ${filters.query.trim() || "un producto que no veo en el catálogo"}.`)}
            >
              <WhatsAppIcon /> Preguntar por WhatsApp
            </ButtonLink>
          </div>
        </div>
      )}
    </div>
  );
}
