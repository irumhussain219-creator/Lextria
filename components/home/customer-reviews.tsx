import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { SectionHeading } from "@/components/home/section-heading";
import { getTopReviews } from "@/services/review-service";
import { getProductById } from "@/services/product-service";

export function CustomerReviews() {
  const reviews = getTopReviews(6);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Customer Love" title="What shoppers are saying" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => {
          const product = getProductById(review.productId);
          return (
            <div key={review.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <StarRating rating={review.rating} size="sm" />
              <p className="line-clamp-4 text-sm text-muted-foreground">&ldquo;{review.comment}&rdquo;</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm">
                <div className="flex items-center gap-1.5 font-medium text-foreground">
                  {review.author}
                  {review.verifiedPurchase && <BadgeCheck className="size-3.5 text-primary" />}
                </div>
                {product && (
                  <Link href={`/products/${product.slug}`} className="line-clamp-1 text-xs text-primary hover:underline">
                    {product.name}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
