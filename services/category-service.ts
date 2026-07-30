import { CATEGORIES, getCategoryBySlug, getSubcategory } from "@/constants/categories";
import { PRODUCTS } from "@/lib/data/products";
import type { Category, CategorySlug } from "@/types/category";

export { getCategoryBySlug, getSubcategory };

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getProductCount(category: CategorySlug): number {
  return PRODUCTS.filter((product) => product.category === category).length;
}

export function getSubcategoryProductCount(category: CategorySlug, subcategory: string): number {
  return PRODUCTS.filter((product) => product.category === category && product.subcategory === subcategory).length;
}
