import type { CategorySlug } from "@/types/category";

export interface Brand {
  name: string;
  categories: CategorySlug[];
}

export const BRANDS: Brand[] = [
  { name: "Pawfect Naturals", categories: ["pet-supplies"] },
  { name: "Wildtail Co.", categories: ["pet-supplies"] },
  { name: "Meadowbark", categories: ["pet-supplies"] },
  { name: "Loyal Hound", categories: ["pet-supplies"] },
  { name: "Whisker & Wing", categories: ["pet-supplies"] },
  { name: "BurrowBest", categories: ["pet-supplies"] },
  { name: "Harborfield Farms", categories: ["grocery"] },
  { name: "Golden Meadow Organics", categories: ["grocery"] },
  { name: "Northbrook Pantry", categories: ["grocery"] },
  { name: "Sunridge Roasters", categories: ["grocery"] },
  { name: "Orchard & Oat", categories: ["grocery"] },
  { name: "Coastal Harvest", categories: ["grocery"] },
  { name: "Clearwater Kitchen", categories: ["household-essentials"] },
  { name: "CrystalPure", categories: ["household-essentials"] },
  { name: "Homestead Supply Co.", categories: ["household-essentials"] },
  { name: "Fresh Linen House", categories: ["household-essentials"] },
  { name: "Everbright", categories: ["household-essentials"] },
  { name: "Lextria Essentials", categories: ["pet-supplies", "grocery", "household-essentials"] },
];

export function getBrandsForCategory(category: CategorySlug): Brand[] {
  return BRANDS.filter((brand) => brand.categories.includes(category));
}
