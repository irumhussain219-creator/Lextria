import { REVIEWS } from "@/lib/data/reviews";
import type { Review } from "@/types/review";

export interface ReviewSummary {
  average: number;
  total: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

export function getReviewsForProduct(productId: string): Review[] {
  return REVIEWS.filter((review) => review.productId === productId).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getTopReviews(limit = 6): Review[] {
  return [...REVIEWS]
    .filter((review) => review.rating >= 4)
    .sort((a, b) => b.helpfulCount - a.helpfulCount)
    .slice(0, limit);
}

export function getReviewSummary(productId: string): ReviewSummary {
  const reviews = getReviewsForProduct(productId);
  const breakdown: ReviewSummary["breakdown"] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const review of reviews) {
    const bucket = Math.min(5, Math.max(1, Math.round(review.rating))) as 1 | 2 | 3 | 4 | 5;
    breakdown[bucket] += 1;
  }
  const average = reviews.length
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
    : 0;
  return { average, total: reviews.length, breakdown };
}
