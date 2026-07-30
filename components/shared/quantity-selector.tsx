"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({ value, onChange, min = 1, max = 99, size = "md", className }: QuantitySelectorProps) {
  const isSmall = size === "sm";
  return (
    <div className={cn("inline-flex items-center rounded-lg border border-border", className)}>
      <Button
        type="button"
        variant="ghost"
        size={isSmall ? "icon-sm" : "icon"}
        className="rounded-r-none"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
      >
        <Minus className={isSmall ? "size-3" : "size-3.5"} />
      </Button>
      <span className={cn("min-w-8 text-center font-medium tabular-nums", isSmall ? "text-sm" : "text-base")}>
        {value}
      </span>
      <Button
        type="button"
        variant="ghost"
        size={isSmall ? "icon-sm" : "icon"}
        className="rounded-l-none"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Increase quantity"
      >
        <Plus className={isSmall ? "size-3" : "size-3.5"} />
      </Button>
    </div>
  );
}
