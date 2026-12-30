import type { CategorySlug } from "./category";

export type ProductTag = "destacado" | "oferta" | "nuevo" | "mas-vendido";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  description: string;
  /** Pesos colombianos, sin decimales. */
  price: number;
  image: string;
  available: boolean;
  featured: boolean;
  tag?: ProductTag;
}

export type SortOption = "relevancia" | "precio-asc" | "precio-desc";

export interface ProductFilterState {
  query: string;
  category: CategorySlug | null;
  onlyAvailable: boolean;
  onlyFeatured: boolean;
  sort: SortOption;
}
