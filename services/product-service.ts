import { PRODUCTS } from "@/lib/data/products";
import type { Product, CategorySlug } from "@/types";

export interface ProductFilters {
  category?: CategorySlug;
  subcategory?: string;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStockOnly?: boolean;
  dealsOnly?: boolean;
  query?: string;
}

export type SortOption = "relevance" | "price-asc" | "price-desc" | "rating" | "newest" | "bestsellers";

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "bestsellers", label: "Best Sellers" },
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Avg. Rating" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const results = [...products];
  switch (sort) {
    case "price-asc":
      return results.sort((a, b) => a.price - b.price);
    case "price-desc":
      return results.sort((a, b) => b.price - a.price);
    case "rating":
      return results.sort((a, b) => b.rating - a.rating);
    case "newest":
      return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case "bestsellers":
      return results.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.rating - a.rating);
    default:
      return results;
  }
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  const idSet = new Set(ids);
  return PRODUCTS.filter((product) => idSet.has(product.id));
}

export function getFeaturedProducts(limit = 8): Product[] {
  return PRODUCTS.filter((product) => product.isFeatured).slice(0, limit);
}

export function getTrendingProducts(limit = 8): Product[] {
  return PRODUCTS.filter((product) => product.isTrending).slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  return PRODUCTS.filter((product) => product.isNewArrival)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function getBestSellers(limit = 8): Product[] {
  return PRODUCTS.filter((product) => product.isBestSeller).slice(0, limit);
}

export function getDealProducts(limit = 8): Product[] {
  return PRODUCTS.filter((product) => product.isDeal).slice(0, limit);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getProductsBySubcategory(category: CategorySlug, subcategory: string): Product[] {
  return PRODUCTS.filter((product) => product.category === category && product.subcategory === subcategory);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return getProductsByIds(product.relatedProductIds ?? []).slice(0, limit);
}

export function getFrequentlyBoughtWith(product: Product): Product[] {
  return getProductsByIds(product.frequentlyBoughtWithIds ?? []);
}

export function searchProducts(query: string, limit = 8): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return PRODUCTS.filter(
    (product) =>
      product.name.toLowerCase().includes(normalized) ||
      product.brand.toLowerCase().includes(normalized) ||
      product.subcategory.toLowerCase().includes(normalized) ||
      product.tags.some((tag) => tag.toLowerCase().includes(normalized))
  ).slice(0, limit);
}

export function filterAndSortProducts(filters: ProductFilters, sort: SortOption = "relevance"): Product[] {
  let results = [...PRODUCTS];

  if (filters.category) results = results.filter((p) => p.category === filters.category);
  if (filters.subcategory) results = results.filter((p) => p.subcategory === filters.subcategory);
  if (filters.brands?.length) results = results.filter((p) => filters.brands!.includes(p.brand));
  if (filters.minPrice != null) results = results.filter((p) => p.price >= filters.minPrice!);
  if (filters.maxPrice != null) results = results.filter((p) => p.price <= filters.maxPrice!);
  if (filters.minRating != null) results = results.filter((p) => p.rating >= filters.minRating!);
  if (filters.inStockOnly) results = results.filter((p) => p.availability !== "out-of-stock");
  if (filters.dealsOnly) results = results.filter((p) => p.isDeal);
  if (filters.query) {
    const normalized = filters.query.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(normalized) ||
        p.brand.toLowerCase().includes(normalized) ||
        p.tags.some((tag) => tag.toLowerCase().includes(normalized))
    );
  }

  return sortProducts(results, sort);
}

export function getPriceBounds(products: Product[] = PRODUCTS): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 0 };
  const prices = products.map((p) => p.price);
  return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
}
