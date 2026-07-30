import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = { sm: "text-sm", md: "text-lg", lg: "text-2xl" };

export function PriceDisplay({ price, originalPrice, size = "md", className }: PriceDisplayProps) {
  const hasDiscount = originalPrice != null && originalPrice > price;
  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className={cn("font-semibold text-foreground", SIZE_MAP[size])}>{formatPrice(price)}</span>
      {hasDiscount && (
        <span className="text-sm text-muted-foreground line-through">{formatPrice(originalPrice)}</span>
      )}
    </div>
  );
}
