import type { CategorySlug } from "./category";

export type Availability = "in-stock" | "low-stock" | "out-of-stock" | "preorder";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface PetInfo {
  species: string[];
  lifeStage: string;
  breedSize?: string;
  feedingGuidelines?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: CategorySlug;
  subcategory: string;
  shortDescription: string;
  description: string;
  images: string[];
  price: number;
  originalPrice?: number;
  currency: "USD";
  rating: number;
  reviewCount: number;
  stock: number;
  availability: Availability;
  unit: string;
  weight?: string;
  tags: string[];
  specifications: ProductSpecification[];
  benefits?: string[];
  ingredients?: string[];
  petInfo?: PetInfo;
  isFeatured: boolean;
  isTrending: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isDeal: boolean;
  dealEndsAt?: string;
  relatedProductIds?: string[];
  frequentlyBoughtWithIds?: string[];
  createdAt: string;
}

export function getDiscountPercentage(product: Pick<Product, "price" | "originalPrice">): number {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}
