import { cn } from "@/lib/utils";
import type { Availability } from "@/types/product";

const AVAILABILITY_CONFIG: Record<Availability, { label: string; dotClass: string; textClass: string }> = {
  "in-stock": { label: "In Stock", dotClass: "bg-emerald-500", textClass: "text-emerald-700 dark:text-emerald-400" },
  "low-stock": { label: "Low Stock", dotClass: "bg-amber-500", textClass: "text-amber-700 dark:text-amber-400" },
  "out-of-stock": { label: "Out of Stock", dotClass: "bg-destructive", textClass: "text-destructive" },
  preorder: { label: "Available for Preorder", dotClass: "bg-secondary", textClass: "text-secondary" },
};

export function AvailabilityIndicator({ availability, className }: { availability: Availability; className?: string }) {
  const config = AVAILABILITY_CONFIG[availability];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", config.textClass, className)}>
      <span className={cn("size-1.5 rounded-full", config.dotClass)} />
      {config.label}
    </span>
  );
}
