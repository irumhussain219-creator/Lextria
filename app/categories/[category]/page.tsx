import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CategoryCard } from "@/components/products/category-card";
import { ProductListing } from "@/components/products/product-listing";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CATEGORIES, getCategoryBySlug } from "@/constants/categories";
import { getSubcategoryProductCount } from "@/services/category-service";
import { getProductsByCategory } from "@/services/product-service";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <main className="flex flex-1 flex-col gap-10 pb-20">
      <div className="relative flex h-72 items-end overflow-hidden sm:h-80">
        <Image src={category.image} alt={category.name} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: category.name }]} invert />
          <h1 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">{category.name}</h1>
          <p className="mt-2 max-w-xl text-white/85">{category.description}</p>
        </div>
      </div>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-xl font-semibold text-foreground">Shop by Type</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {category.subcategories.map((sub) => (
            <CategoryCard
              key={sub.slug}
              href={`/categories/${category.slug}/${sub.slug}`}
              name={sub.name}
              image={sub.image}
              productCount={getSubcategoryProductCount(category.slug, sub.slug)}
              className="aspect-square"
            />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">All {category.name}</h2>
        <ProductListing products={products} defaultSort="relevance" />
      </section>
    </main>
  );
}
