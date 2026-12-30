import type { MetadataRoute } from "next";
import { store } from "@/config/store";
import { getCategories, getProducts } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return [
    "/",
    "/productos",
    ...categories.map(({ slug }) => `/categoria/${slug}`),
    ...products.map(({ slug }) => `/productos/${slug}`),
  ].map((path) => ({ url: new URL(path, store.siteUrl).toString() }));
}
