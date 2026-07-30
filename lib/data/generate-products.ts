import type { Product, ProductSpecification, PetInfo } from "@/types/product";
import { RAW_PRODUCTS, type RawProduct } from "./raw-products";
import { getCuratedImages } from "./product-images";

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function mulberry32(seed: number) {
  let a = seed;
  return function random(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededRandom(seed: string, min: number, max: number): number {
  const rand = mulberry32(hashString(seed));
  return min + rand() * (max - min);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const BASE_DATE = new Date("2026-07-28T00:00:00.000Z");

function daysAgoIso(days: number): string {
  const date = new Date(BASE_DATE);
  date.setUTCDate(date.getUTCDate() - Math.round(days));
  return date.toISOString();
}

const SUBCATEGORY_SPEC_LABELS: Record<string, string[]> = {
  "dog-products": ["Life Stage", "Breed Size", "Special Diet"],
  "cat-products": ["Life Stage", "Special Diet"],
  "bird-supplies": ["Species", "Diet Type"],
  "fish-supplies": ["Tank Type", "Water Type"],
  "small-animal-supplies": ["Species", "Habitat Type"],
  snacks: ["Serving Size", "Servings Per Container"],
  "organic-foods": ["Certification", "Serving Size"],
  beverages: ["Serving Size", "Caffeine"],
  pantry: ["Serving Size", "Shelf Life"],
  breakfast: ["Serving Size", "Servings Per Container"],
  cleaning: ["Scent", "Surface Type"],
  kitchen: ["Material", "Dishwasher Safe"],
  bathroom: ["Material", "Ply Count"],
  laundry: ["Load Type", "HE Compatible"],
};

function buildSpecifications(raw: RawProduct): ProductSpecification[] {
  const base: ProductSpecification[] = [
    { label: "Brand", value: raw.brand },
    { label: "Weight", value: raw.weight },
    { label: "Unit", value: raw.unit },
    { label: "Country of Origin", value: "United States" },
  ];

  const extraLabels = SUBCATEGORY_SPEC_LABELS[raw.subcategory] ?? [];
  const extraValues: Record<string, string> = {
    "Life Stage": raw.tags.includes("puppy") ? "Puppy" : raw.tags.includes("senior") ? "Senior" : "Adult",
    "Breed Size": raw.tags.includes("small breed") ? "Small Breed" : raw.tags.includes("large breed") ? "Large Breed" : "All Breed Sizes",
    "Special Diet": raw.tags.includes("grain-free") ? "Grain-Free" : "Standard",
    Species: raw.subcategory === "bird-supplies" ? "Birds" : raw.subcategory === "small-animal-supplies" ? "Small Animals" : "All",
    "Diet Type": raw.tags.includes("seed mix") ? "Seed Mix" : raw.tags.includes("pellets") ? "Pellet Diet" : "Treat",
    "Tank Type": "Freshwater",
    "Water Type": "Freshwater",
    "Habitat Type": raw.tags.includes("bedding") ? "Bedding" : raw.tags.includes("hay") ? "Feed" : "Habitat",
    "Serving Size": "1 serving",
    "Servings Per Container": "8-12",
    Certification: "USDA Organic",
    Caffeine: raw.subcategory === "beverages" && (raw.name.includes("Coffee") || raw.name.includes("Chai") || raw.name.includes("Tea")) ? "Contains Caffeine" : "Caffeine-Free",
    "Shelf Life": "12-18 months unopened",
    Scent: raw.tags.find((tag) => ["citrus", "unscented", "fresh linen"].includes(tag)) ?? "Fresh Scent",
    "Surface Type": "Multi-Surface",
    Material: raw.subcategory === "bathroom" ? "100% Cotton" : "BPA-Free Plastic",
    "Dishwasher Safe": "Yes",
    "Ply Count": raw.name.includes("3-Ply") ? "3-Ply" : "2-Ply",
    "Load Type": "Standard & HE Washers",
    "HE Compatible": "Yes",
  };

  const extras = extraLabels.map((label) => ({ label, value: extraValues[label] ?? "N/A" }));
  return [...base, ...extras];
}

function buildBenefits(raw: RawProduct): string[] | undefined {
  const benefitMap: Record<string, string[]> = {
    "dog-products": ["Supports a healthy coat and skin", "Formulated for everyday digestive health", "No artificial colors or flavors"],
    "cat-products": ["Supports urinary and digestive health", "Made with real, named meat sources", "No artificial preservatives"],
    "bird-supplies": ["Supports healthy feather condition", "Fortified with essential vitamins", "Encourages natural foraging behavior"],
    "fish-supplies": ["Supports clear, balanced water chemistry", "Safe for regular use in freshwater tanks", "Backed by aquarist-tested formulas"],
    "small-animal-supplies": ["Supports healthy digestion", "Dust-free for sensitive respiratory systems", "Encourages natural behaviors"],
    cleaning: ["Cuts grease and everyday grime fast", "Leaves no streaky residue", "Safe for daily household use"],
    kitchen: ["Built for everyday kitchen durability", "Keeps food fresher, longer", "Designed for easy cleanup"],
    bathroom: ["Gentle on skin with everyday use", "Soft yet durable construction", "Dermatologist-tested comfort"],
    laundry: ["Effective in cold and warm water washes", "Safe for HE and standard machines", "Long-lasting, fresh results"],
  };
  return benefitMap[raw.subcategory];
}

const GROCERY_INGREDIENTS: Record<string, string[]> = {
  snacks: ["Whole grain oats", "Cane sugar", "Sunflower oil", "Sea salt", "Natural flavors"],
  "organic-foods": ["Organic whole grains", "Organic cane sugar", "Sea salt", "No artificial additives"],
  beverages: ["Filtered water", "Natural flavors", "Citric acid", "Cane sugar (where applicable)"],
  pantry: ["Durum wheat semolina", "Sea salt", "Sunflower oil", "Vine-ripened tomatoes (sauces only)"],
  breakfast: ["Whole grain oats", "Cane sugar", "Honey", "Sea salt", "Natural flavors"],
};

const PET_FOOD_INGREDIENTS: Record<string, string[]> = {
  "dog-products": ["Deboned chicken", "Peas", "Chicken meal", "Sweet potato", "Flaxseed", "Mixed tocopherols (a natural preservative)"],
  "cat-products": ["Chicken", "Chicken broth", "Salmon", "Rice flour", "Taurine", "Mixed tocopherols (a natural preservative)"],
  "bird-supplies": ["Sunflower seed", "Millet", "Safflower seed", "Dried fruit", "Vitamin & mineral supplement"],
  "small-animal-supplies": ["Timothy hay", "Ground oats", "Vitamin C supplement", "Alfalfa meal"],
};

function buildIngredients(raw: RawProduct): string[] | undefined {
  if (raw.category === "grocery") {
    return GROCERY_INGREDIENTS[raw.subcategory];
  }
  const isFood = /food|treat|chew/i.test(raw.name);
  if (raw.category === "pet-supplies" && isFood) {
    return PET_FOOD_INGREDIENTS[raw.subcategory];
  }
  return undefined;
}

function buildPetInfo(raw: RawProduct): PetInfo | undefined {
  if (raw.category !== "pet-supplies") return undefined;
  const speciesMap: Record<string, string[]> = {
    "dog-products": ["Dog"],
    "cat-products": ["Cat"],
    "bird-supplies": ["Bird"],
    "fish-supplies": ["Fish"],
    "small-animal-supplies": ["Rabbit", "Guinea Pig", "Hamster"],
  };
  const lifeStage = raw.tags.includes("puppy") ? "Puppy" : "Adult";
  const breedSize = raw.tags.includes("small breed")
    ? "Small Breed"
    : raw.tags.includes("large breed")
      ? "Large Breed"
      : "All Sizes";
  return {
    species: speciesMap[raw.subcategory] ?? ["All Pets"],
    lifeStage,
    breedSize,
    feedingGuidelines: /food/i.test(raw.name)
      ? "Feed according to weight and activity level; provide fresh water at all times. Transition gradually over 7 days when switching foods."
      : undefined,
  };
}

function buildFlags(index: number, discountPercent?: number) {
  return {
    isFeatured: index % 5 === 0,
    isTrending: index % 7 === 0,
    isNewArrival: index % 6 === 0,
    isBestSeller: index % 4 === 0,
    isDeal: Boolean(discountPercent && discountPercent > 0),
  };
}

function buildProduct(raw: RawProduct, index: number): Product {
  const brandSlug = slugify(raw.brand);
  const slug = `${slugify(raw.name)}-${brandSlug.split("-")[0]}`;
  const id = `p-${String(index + 1).padStart(3, "0")}`;
  const sku = `LX-${raw.category.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(4, "0")}`;

  const discountPercent = raw.discountPercent;
  const originalPrice = discountPercent
    ? Math.round((raw.price / (1 - discountPercent / 100)) * 100) / 100
    : undefined;

  const rating = Math.round(seededRandom(`${slug}-rating`, 3.7, 5.0) * 10) / 10;
  const reviewCount = Math.round(seededRandom(`${slug}-reviews`, 18, 1240));
  const stock = Math.round(seededRandom(`${slug}-stock`, 0, 250));
  const availability = stock === 0 ? "out-of-stock" : stock < 15 ? "low-stock" : "in-stock";

  const flags = buildFlags(index, discountPercent);
  let daysAgo = seededRandom(`${slug}-created`, 1, 200);
  if (flags.isNewArrival && daysAgo > 25) {
    daysAgo = seededRandom(`${slug}-created-new`, 1, 22);
  }

  return {
    id,
    slug,
    sku,
    name: raw.name,
    brand: raw.brand,
    category: raw.category,
    subcategory: raw.subcategory,
    shortDescription: raw.shortDescription,
    description: raw.description,
    images: getCuratedImages(raw),
    price: raw.price,
    originalPrice,
    currency: "USD",
    rating,
    reviewCount,
    stock,
    availability,
    unit: raw.unit,
    weight: raw.weight,
    tags: raw.tags,
    specifications: buildSpecifications(raw),
    benefits: buildBenefits(raw),
    ingredients: buildIngredients(raw),
    petInfo: buildPetInfo(raw),
    isFeatured: flags.isFeatured,
    isTrending: flags.isTrending,
    isNewArrival: flags.isNewArrival,
    isBestSeller: flags.isBestSeller,
    isDeal: flags.isDeal,
    dealEndsAt: flags.isDeal ? daysAgoIso(-seededRandom(`${slug}-deal-end`, 2, 12)) : undefined,
    createdAt: daysAgoIso(daysAgo),
  };
}

function attachRelations(products: Product[]): Product[] {
  const bySubcategory = new Map<string, Product[]>();
  for (const product of products) {
    const key = `${product.category}:${product.subcategory}`;
    const list = bySubcategory.get(key) ?? [];
    list.push(product);
    bySubcategory.set(key, list);
  }

  return products.map((product) => {
    const key = `${product.category}:${product.subcategory}`;
    const siblings = (bySubcategory.get(key) ?? []).filter((sibling) => sibling.id !== product.id);
    const startIndex = siblings.findIndex((sibling) => sibling.id > product.id);
    const ordered = startIndex >= 0 ? [...siblings.slice(startIndex), ...siblings.slice(0, startIndex)] : siblings;
    const relatedProductIds = ordered.slice(0, 4).map((sibling) => sibling.id);
    const frequentlyBoughtWithIds = ordered.slice(4, 6).length
      ? ordered.slice(4, 6).map((sibling) => sibling.id)
      : ordered.slice(0, 2).map((sibling) => sibling.id);

    return { ...product, relatedProductIds, frequentlyBoughtWithIds };
  });
}

export function generateProducts(): Product[] {
  const base = RAW_PRODUCTS.map((raw, index) => buildProduct(raw, index));
  return attachRelations(base);
}
