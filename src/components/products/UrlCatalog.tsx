"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { Category } from "@/types/category";
import type { ProductFilterState } from "@/types/product";
import { CatalogView, type CatalogData } from "./CatalogView";

function parseFilters(search: string, categories: Category[]): ProductFilterState {
  const params = new URLSearchParams(search);
  const sort = params.get("orden");
  return {
    query: params.get("q") ?? "",
    category: categories.find(({ slug }) => slug === params.get("categoria"))?.slug ?? null,
    onlyAvailable: params.get("disponibles") === "1",
    onlyFeatured: params.get("destacados") === "1",
    sort: sort === "precio-asc" || sort === "precio-desc" ? sort : "relevancia",
  };
}

function serializeFilters(filters: ProductFilterState): string {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.category) params.set("categoria", filters.category);
  if (filters.onlyAvailable) params.set("disponibles", "1");
  if (filters.onlyFeatured) params.set("destacados", "1");
  if (filters.sort !== "relevancia") params.set("orden", filters.sort);
  return params.toString();
}

/**
 * Catálogo cuyos filtros quedan en la URL, para compartirlos por WhatsApp.
 *
 * Next actualiza useSearchParams con retraso respecto a replaceState. Por eso el
 * estado local manda mientras se escribe, y la URL solo se vuelve a leer cuando
 * el cambio vino de fuera (buscador del encabezado, botón Atrás).
 */
export function UrlCatalog(data: CatalogData) {
  const search = useSearchParams().toString();
  const [state, setState] = useState(() => ({
    filters: parseFilters(search, data.categories),
    seen: search,
    pending: [] as string[],
  }));

  if (search !== state.seen) {
    const own = state.pending.indexOf(search);
    setState({
      seen: search,
      pending: own >= 0 ? state.pending.slice(own + 1) : [],
      filters: own >= 0 ? state.filters : parseFilters(search, data.categories),
    });
  }

  function handleChange(filters: ProductFilterState) {
    const next = serializeFilters(filters);
    setState((current) => ({ ...current, filters, pending: [...current.pending, next] }));
    window.history.replaceState(null, "", next ? `?${next}` : window.location.pathname);
  }

  return <CatalogView {...data} filters={state.filters} onFiltersChange={handleChange} />;
}
