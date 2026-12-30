"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { defaultFilters } from "@/lib/filterProducts";
import type { CategorySlug } from "@/types/category";
import type { ProductFilterState } from "@/types/product";
import { CatalogView, type CatalogData } from "./CatalogView";

interface LocalCatalogProps extends CatalogData {
  /** En una página de categoría, elegir otra categoría navega a su página. */
  pageCategory?: CategorySlug;
}

/** Catálogo con filtros en memoria: inicio y páginas de categoría. */
export function LocalCatalog({ pageCategory, ...data }: LocalCatalogProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<ProductFilterState>({ ...defaultFilters, category: pageCategory ?? null });

  function handleChange(next: ProductFilterState) {
    if (pageCategory && next.category !== pageCategory) {
      router.push(next.category ? `/categoria/${next.category}` : "/productos");
      return;
    }
    setFilters(next);
  }

  return <CatalogView {...data} filters={filters} onFiltersChange={handleChange} />;
}
