import type { Category } from "@/types/category";
import type { Product, ProductFilterState } from "@/types/product";

export const defaultFilters: ProductFilterState = {
  query: "",
  category: null,
  onlyAvailable: false,
  onlyFeatured: false,
  sort: "relevancia",
};

function toWords(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** "martillos" también debe encontrar "martillo". */
function singular(word: string): string {
  return word.length > 4 ? word.replace(/(es|s)$/, "") : word;
}

const ignoredWords = new Set(["de", "para", "el", "la", "los", "las", "con", "y", "e"]);

export function searchProducts(
  products: Product[],
  categories: Category[],
  query: string,
): Product[] {
  const terms = toWords(query).filter((word) => !ignoredWords.has(word)).map(singular);
  if (terms.length === 0) return query.trim() ? [] : products;

  const categoryNames = new Map(categories.map(({ slug, name }) => [slug, name]));

  const scored = products.flatMap((product) => {
    const name = toWords(product.name);
    const rest = toWords(`${categoryNames.get(product.category) ?? ""} ${product.description}`);
    let score = 0;
    for (const term of terms) {
      if (name.some((word) => word.startsWith(term))) score += 2;
      else if (rest.some((word) => word.startsWith(term))) score += 1;
      else return [];
    }
    return [{ product, score }];
  });

  return scored.sort((a, b) => b.score - a.score).map(({ product }) => product);
}

export function filterProducts(
  products: Product[],
  categories: Category[],
  filters: ProductFilterState,
): Product[] {
  const result = searchProducts(products, categories, filters.query).filter(
    (product) =>
      (!filters.category || product.category === filters.category) &&
      (!filters.onlyAvailable || product.available) &&
      (!filters.onlyFeatured || product.featured),
  );

  if (filters.sort === "precio-asc") return result.toSorted((a, b) => a.price - b.price);
  if (filters.sort === "precio-desc") return result.toSorted((a, b) => b.price - a.price);
  return result;
}
