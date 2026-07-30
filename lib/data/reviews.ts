import { PRODUCTS } from "./products";
import { generateReviewsForProduct } from "./generate-reviews";
import type { Review } from "@/types/review";

export const REVIEWS: Review[] = PRODUCTS.flatMap((product) => generateReviewsForProduct(product));
