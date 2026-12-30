"use client";

import { Search, X } from "lucide-react";
import { defaultFilters } from "@/lib/filterProducts";
import type { Category, CategorySlug } from "@/types/category";
import type { ProductFilterState, SortOption } from "@/types/product";

interface ProductFiltersProps {
  filters: ProductFilterState;
  onChange: (filters: ProductFilterState) => void;
  categories: Category[];
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "relevancia", label: "Orden del catálogo" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
];

function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full border-2 px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
        pressed ? "border-navy bg-navy text-white" : "border-navy/15 bg-white hover:border-navy"
      }`}
    >
      {children}
    </button>
  );
}

export function ProductFilters({ filters, onChange, categories }: ProductFiltersProps) {
  const set = (changes: Partial<ProductFilterState>) => onChange({ ...filters, ...changes });
  const toggleCategory = (slug: CategorySlug) => set({ category: filters.category === slug ? null : slug });
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(defaultFilters);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy/65" />
          <input
            type="search"
            aria-label="Filtrar el catálogo por nombre o categoría"
            placeholder="Buscar en el catálogo"
            value={filters.query}
            onChange={(event) => set({ query: event.target.value })}
            className="h-12 w-full rounded-lg border-2 border-navy/15 bg-white pr-4 pl-12 text-base placeholder:text-navy/65 hover:border-navy/40"
          />
        </div>
        <select
          aria-label="Ordenar productos"
          value={filters.sort}
          onChange={(event) => set({ sort: event.target.value as SortOption })}
          className="h-12 rounded-lg border-2 border-navy/15 bg-white px-3 text-base font-medium hover:border-navy/40"
        >
          {sortOptions.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div role="group" aria-label="Categorías" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0">
        <Chip pressed={filters.category === null} onClick={() => set({ category: null })}>Todas</Chip>
        {categories.map(({ slug, name }) => (
          <Chip key={slug} pressed={filters.category === slug} onClick={() => toggleCategory(slug)}>{name}</Chip>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5">
          <input type="checkbox" checked={filters.onlyAvailable} onChange={(event) => set({ onlyAvailable: event.target.checked })} className="size-5 accent-navy" />
          Solo disponibles
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5">
          <input type="checkbox" checked={filters.onlyFeatured} onChange={(event) => set({ onlyFeatured: event.target.checked })} className="size-5 accent-navy" />
          Solo destacados
        </label>
        {isFiltered && (
          <button type="button" onClick={() => onChange(defaultFilters)} className="flex min-h-11 items-center gap-1.5 font-semibold underline decoration-sun decoration-3 underline-offset-4">
            <X aria-hidden="true" className="size-4" /> Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
}
