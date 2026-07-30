import type { Category } from "@/types/category";
import { placeholderImage } from "@/lib/placeholder-image";

export const CATEGORIES: Category[] = [
  {
    slug: "pet-supplies",
    name: "Pet Supplies",
    description: "Food, treats, and gear for the whole animal family.",
    image: placeholderImage("cat-pet-supplies", 1200, 800),
    icon: "PawPrint",
    subcategories: [
      {
        slug: "dog-products",
        name: "Dog Products",
        description: "Food, treats, toys, and care for dogs.",
        image: placeholderImage("sub-dog-products", 800, 800),
      },
      {
        slug: "cat-products",
        name: "Cat Products",
        description: "Food, litter, toys, and care for cats.",
        image: placeholderImage("sub-cat-products", 800, 800),
      },
      {
        slug: "bird-supplies",
        name: "Bird Supplies",
        description: "Feed, cages, and enrichment for birds.",
        image: placeholderImage("sub-bird-supplies", 800, 800),
      },
      {
        slug: "fish-supplies",
        name: "Fish Supplies",
        description: "Aquarium food, filters, and water care.",
        image: placeholderImage("sub-fish-supplies", 800, 800),
      },
      {
        slug: "small-animal-supplies",
        name: "Small Animal Supplies",
        description: "Bedding, food, and habitats for small pets.",
        image: placeholderImage("sub-small-animal", 800, 800),
      },
    ],
  },
  {
    slug: "grocery",
    name: "Grocery",
    description: "Pantry staples and fresh favorites for every meal.",
    image: placeholderImage("cat-grocery", 1200, 800),
    icon: "ShoppingBasket",
    subcategories: [
      {
        slug: "snacks",
        name: "Snacks",
        description: "Chips, bars, crackers, and sweet treats.",
        image: placeholderImage("sub-snacks", 800, 800),
      },
      {
        slug: "organic-foods",
        name: "Organic Foods",
        description: "Certified organic pantry and fresh staples.",
        image: placeholderImage("sub-organic-foods", 800, 800),
      },
      {
        slug: "beverages",
        name: "Beverages",
        description: "Coffee, tea, juice, and sparkling drinks.",
        image: placeholderImage("sub-beverages", 800, 800),
      },
      {
        slug: "pantry",
        name: "Pantry",
        description: "Grains, sauces, oils, and cooking essentials.",
        image: placeholderImage("sub-pantry", 800, 800),
      },
      {
        slug: "breakfast",
        name: "Breakfast",
        description: "Cereal, oats, syrup, and morning favorites.",
        image: placeholderImage("sub-breakfast", 800, 800),
      },
    ],
  },
  {
    slug: "household-essentials",
    name: "Household Essentials",
    description: "Everything to keep your home fresh and running smoothly.",
    image: placeholderImage("cat-household", 1200, 800),
    icon: "Home",
    subcategories: [
      {
        slug: "cleaning",
        name: "Cleaning",
        description: "Surface cleaners, disinfectants, and supplies.",
        image: placeholderImage("sub-cleaning", 800, 800),
      },
      {
        slug: "kitchen",
        name: "Kitchen",
        description: "Storage, foil, trash bags, and kitchen tools.",
        image: placeholderImage("sub-kitchen", 800, 800),
      },
      {
        slug: "bathroom",
        name: "Bathroom",
        description: "Paper products, bath essentials, and more.",
        image: placeholderImage("sub-bathroom", 800, 800),
      },
      {
        slug: "laundry",
        name: "Laundry",
        description: "Detergent, fabric softener, and dryer care.",
        image: placeholderImage("sub-laundry", 800, 800),
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getSubcategory(categorySlug: string, subcategorySlug: string) {
  const category = getCategoryBySlug(categorySlug);
  return category?.subcategories.find((sub) => sub.slug === subcategorySlug);
}
