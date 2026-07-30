import { StarRating } from "@/components/shared/star-rating";
import type { ReviewSummary as ReviewSummaryType } from "@/services/review-service";

export function ReviewSummary({ summary }: { summary: ReviewSummaryType }) {
  const tiers = [5, 4, 3, 2, 1] as const;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
      <div className="flex flex-col items-center gap-1 sm:items-start">
        <span className="font-heading text-4xl font-bold text-foreground">{summary.average.toFixed(1)}</span>
        <StarRating rating={summary.average} size="md" />
        <span className="text-sm text-muted-foreground">{summary.total.toLocaleString()} reviews</span>
      </div>
      <div className="flex w-full max-w-sm flex-col gap-1.5">
        {tiers.map((tier) => {
          const count = summary.breakdown[tier];
          const percentage = summary.total ? Math.round((count / summary.total) * 100) : 0;
          return (
            <div key={tier} className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-8 shrink-0">{tier} star</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-accent" style={{ width: `${percentage}%` }} />
              </div>
              <span className="w-8 shrink-0 text-right">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
