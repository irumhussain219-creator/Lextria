import { CategoryCard } from "@/components/products/category-card";
import { SectionHeading } from "@/components/home/section-heading";
import { getAllCategories, getProductCount } from "@/services/category-service";

export function FeaturedCategories() {
  const categories = getAllCategories();

  return (
    <section id="categories" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Shop by Category"
        title="Everything your household relies on"
        description="Three categories, one trusted source — curated for quality and convenience."
      />
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard
            key={category.slug}
            href={`/categories/${category.slug}`}
            name={category.name}
            description={category.description}
            image={category.image}
            productCount={getProductCount(category.slug)}
          />
        ))}
      </div>
    </section>
  );
}
