"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useId, useMemo, useState, type FormEvent, type KeyboardEvent } from "react";
import { searchProducts } from "@/lib/filterProducts";
import { formatCurrency } from "@/lib/formatCurrency";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { SafeImage } from "@/components/ui/SafeImage";

interface ProductSearchProps {
  products: Product[];
  categories: Category[];
  autoFocus?: boolean;
  onNavigate?: () => void;
}

/** Buscador del encabezado con sugerencias; Enter lleva al catálogo filtrado. */
export function ProductSearch({ products, categories, autoFocus, onNavigate }: ProductSearchProps) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const trimmed = query.trim();
  const suggestions = useMemo(
    () => (trimmed.length < 2 ? [] : searchProducts(products, categories, trimmed).slice(0, 5)),
    [products, categories, trimmed],
  );
  const showPanel = isOpen && trimmed.length >= 2;

  function goTo(href: string) {
    setIsOpen(false);
    setActive(-1);
    setQuery("");
    router.push(href);
    onNavigate?.();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const selected = suggestions[active];
    if (selected) return goTo(`/productos/${selected.slug}`);
    goTo(trimmed ? `/productos?q=${encodeURIComponent(trimmed)}` : "/productos");
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") setIsOpen(false);
    if (!suggestions.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    setIsOpen(true);
    const step = event.key === "ArrowDown" ? 1 : -1;
    setActive((current) => {
      const next = current + step;
      if (next >= suggestions.length) return -1;
      return next < -1 ? suggestions.length - 1 : next;
    });
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      className="relative"
    >
      <input
        type="search"
        role="combobox"
        aria-label="Buscar productos"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        autoComplete="off"
        autoFocus={autoFocus}
        placeholder="¿Qué necesitas? Martillo, pintura, tubo…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(-1);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        className="h-12 w-full rounded-lg bg-white pr-14 pl-4 text-base text-navy placeholder:text-navy/65 [&::-webkit-search-cancel-button]:hidden"
      />
      <button type="submit" aria-label="Buscar" className="absolute inset-y-1 right-1 grid w-11 place-items-center rounded-md bg-sun text-navy transition-colors hover:bg-navy hover:text-white">
        <Search aria-hidden="true" className="size-5" />
      </button>

      <div
        id={listId}
        role="listbox"
        aria-label="Sugerencias"
        hidden={!showPanel}
        className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-xl bg-white text-navy shadow-lift"
      >
        {suggestions.map((product, index) => (
          <button
            key={product.id}
            id={`${listId}-${index}`}
            type="button"
            role="option"
            tabIndex={-1}
            aria-selected={index === active}
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => goTo(`/productos/${product.slug}`)}
            className="flex w-full items-center gap-3 p-2.5 text-left aria-selected:bg-mist"
          >
            <span className="relative size-12 shrink-0 overflow-hidden rounded-md">
              <SafeImage src={product.image} alt="" sizes="48px" />
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{product.name}</span>
            <span className="font-rotulo text-lg font-bold">{formatCurrency(product.price)}</span>
          </button>
        ))}
        {suggestions.length === 0 && (
          <p className="p-4 text-sm">No encontramos “{trimmed}”. Prueba con otra palabra, como “llave” o “pintura”.</p>
        )}
      </div>
    </form>
  );
}
