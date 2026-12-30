import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { LocalCatalog } from "@/components/products/LocalCatalog";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { getCategories, getCategoryBySlug, getProducts } from "@/lib/catalog";

export async function generateStaticParams() {
  return (await getCategories()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const category = await getCategoryBySlug((await params).slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categoria/${category.slug}` },
    openGraph: { title: category.name, description: category.description, images: [category.image] },
  };
}

export default async function CategoryPage({ params }: PageProps<"/categoria/[slug]">) {
  const { slug } = await params;
  const [category, products, categories] = await Promise.all([getCategoryBySlug(slug), getProducts(), getCategories()]);
  if (!category) notFound();

  return (
    <>
      <PageHeader title={category.name} description={category.description} image={category.image} parent={{ label: "Productos", href: "/productos" }} />
      <div className="bg-mist">
        <div className="container-page space-y-6 py-8 lg:py-12">
          <DemoNotice />
          <LocalCatalog key={category.slug} pageCategory={category.slug} products={products} categories={categories} />
        </div>
      </div>
    </>
  );
}
