import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Availability } from "@/components/products/Availability";
import { BuyBox } from "@/components/products/BuyBox";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Badge } from "@/components/ui/Badge";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { SafeImage } from "@/components/ui/SafeImage";
import { getCategories, getProductBySlug, getProducts } from "@/lib/catalog";
import { formatCurrency } from "@/lib/formatCurrency";

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/productos/${product.slug}` },
    openGraph: { title: product.name, description: product.description, images: [product.image] },
  };
}

export default async function ProductPage({ params }: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const [product, products, categories] = await Promise.all([getProductBySlug(slug), getProducts(), getCategories()]);
  if (!product) notFound();

  const category = categories.find((item) => item.slug === product.category);
  const related = [
    ...products.filter((item) => item.category === product.category && item.id !== product.id),
    ...products.filter((item) => item.category !== product.category && item.featured),
  ].slice(0, 4);

  return (
    <div className="bg-mist">
      <div className="container-page py-6 lg:py-10">
        <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-navy/75">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/productos" className="inline-block py-1.5 hover:underline">Productos</Link></li>
            <li className="flex items-center gap-1.5">
              <ChevronRight aria-hidden="true" className="size-4" />
              <Link href={`/categoria/${product.category}`} className="inline-block py-1.5 hover:underline">{category?.name}</Link>
            </li>
            <li aria-current="page" className="flex items-center gap-1.5">
              <ChevronRight aria-hidden="true" className="size-4" /> {product.name}
            </li>
          </ol>
        </nav>

        <article data-product={product.slug} className="grid overflow-hidden rounded-2xl bg-white shadow-card lg:grid-cols-2">
          <div className="relative aspect-square bg-mist">
            <SafeImage src={product.image} alt={product.name} sizes="(min-width: 1024px) 632px, 100vw" loading="eager" fetchPriority="high" />
          </div>
          <div className="flex flex-col justify-center gap-5 p-5 sm:p-8 lg:p-12">
            {product.tag && <div><Badge tag={product.tag} /></div>}
            <h1 className="font-rotulo text-4xl leading-none font-black tracking-tight text-balance sm:text-5xl">{product.name}</h1>
            <p className="text-lg text-pretty text-navy/80">{product.description}</p>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="font-rotulo text-6xl leading-none font-black tracking-tight">{formatCurrency(product.price)}</p>
              <Availability available={product.available} />
            </div>
            <DemoNotice />
            <BuyBox product={product} />
          </div>
        </article>

        <section aria-label="Productos relacionados" className="pt-14 pb-6 lg:pt-20">
          <h2 className="font-rotulo mb-6 text-4xl font-extrabold tracking-tight">También te puede servir</h2>
          <ProductGrid products={related} categories={categories} />
        </section>
      </div>
    </div>
  );
}
