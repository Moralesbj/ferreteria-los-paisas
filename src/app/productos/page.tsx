import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { UrlCatalog } from "@/components/products/UrlCatalog";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { getCategories, getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Productos",
  description: "Catálogo de herramientas, materiales, electricidad, plomería, pinturas y artículos para el hogar.",
  alternates: { canonical: "/productos" },
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <PageHeader title="Productos" description="Busca lo que necesitas y arma tu pedido." />
      <div className="bg-mist">
        <div className="container-page space-y-6 py-8 lg:py-12">
          <DemoNotice />
          <Suspense fallback={<ProductGrid products={products.slice(0, 12)} categories={categories} />}>
            <UrlCatalog products={products} categories={categories} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
