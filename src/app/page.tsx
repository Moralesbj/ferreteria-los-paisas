import { Benefits } from "@/components/home/Benefits";
import { Categories } from "@/components/home/Categories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { Location } from "@/components/home/Location";
import { LocalCatalog } from "@/components/products/LocalCatalog";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getCategories, getProducts } from "@/lib/catalog";

export default async function HomePage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <Hero />
      <Categories categories={categories} />
      <FeaturedProducts products={products.filter(({ featured }) => featured)} categories={categories} />
      <section id="catalogo" className="scroll-mt-16 bg-mist py-16 lg:py-24">
        <div className="container-page">
          <SectionTitle title="Arma tu pedido" description="Busca, compara precios y agrega al carrito. Nos llega por WhatsApp." />
          <div className="mb-6">
            <DemoNotice />
          </div>
          <LocalCatalog products={products} categories={categories} />
        </div>
      </section>
      <Benefits />
      <Location />
    </>
  );
}
