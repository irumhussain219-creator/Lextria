"use client";

import { useState } from "react";
import { BadgeCheck, ThumbsUp } from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { formatDate } from "@/lib/format";
import type { Review } from "@/types/review";

export function ReviewCard({ review }: { review: Review }) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount);
  const [marked, setMarked] = useState(false);

  return (
    <div className="flex flex-col gap-2 border-b border-border py-6 last:border-0">
      <div className="flex items-center justify-between gap-2">
        <StarRating rating={review.rating} size="sm" />
        <span className="text-xs text-muted-foreground">{formatDate(review.date)}</span>
      </div>
      <h4 className="font-medium text-foreground">{review.title}</h4>
      <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
      <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-foreground">{review.author}</span>
          {review.verifiedPurchase && (
            <span className="inline-flex items-center gap-1 text-primary">
              <BadgeCheck className="size-3.5" /> Verified Purchase
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            if (marked) return;
            setHelpfulCount((c) => c + 1);
            setMarked(true);
          }}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 transition-colors hover:bg-muted hover:text-foreground disabled:opacity-60"
          disabled={marked}
        >
          <ThumbsUp className={marked ? "size-3.5 fill-current" : "size-3.5"} />
          Helpful ({helpfulCount})
        </button>
      </div>
    </div>
  );
}
