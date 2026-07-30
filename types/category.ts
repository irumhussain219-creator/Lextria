export type CategorySlug = "pet-supplies" | "grocery" | "household-essentials";

export interface Subcategory {
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  icon: string;
  subcategories: Subcategory[];
}
