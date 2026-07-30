import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/products/product-listing";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CATEGORIES, getCategoryBySlug, getSubcategory } from "@/constants/categories";
import { getProductsBySubcategory } from "@/services/product-service";

interface SubcategoryPageProps {
  params: Promise<{ category: string; subcategory: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => ({ category: category.slug, subcategory: sub.slug }))
  );
}

export async function generateMetadata({ params }: SubcategoryPageProps): Promise<Metadata> {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  const subcategory = category && getSubcategory(categorySlug, subcategorySlug);
  if (!category || !subcategory) return {};
  return {
    title: `${subcategory.name} | ${category.name}`,
    description: subcategory.description,
    alternates: { canonical: `/categories/${category.slug}/${subcategory.slug}` },
  };
}

export default async function SubcategoryPage({ params }: SubcategoryPageProps) {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  const subcategory = category && getSubcategory(categorySlug, subcategorySlug);
  if (!category || !subcategory) notFound();

  const products = getProductsBySubcategory(category.slug, subcategory.slug);

  return (
    <main className="flex flex-1 flex-col gap-10 pb-20">
      <div className="relative flex h-56 items-end overflow-hidden sm:h-64">
        <Image src={subcategory.image} alt={subcategory.name} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: category.name, href: `/categories/${category.slug}` },
              { label: subcategory.name },
            ]}
            invert
          />
          <h1 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">{subcategory.name}</h1>
          <p className="mt-2 max-w-xl text-white/85">{subcategory.description}</p>
        </div>
      </div>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProductListing products={products} defaultSort="relevance" />
      </section>
    </main>
  );
}
