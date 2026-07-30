"use client";

import { useState } from "react";
import { Tag, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { CouponResult } from "@/services/coupon-service";

interface PromoCodeFormProps {
  couponCode: string | null;
  couponResult: CouponResult | null;
  onApply: (code: string | null) => void;
}

export function PromoCodeForm({ couponCode, couponResult, onApply }: PromoCodeFormProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    onApply(value.trim());
  }

  if (couponCode) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted px-3 py-2 text-sm">
        <span className="flex items-center gap-1.5 font-medium text-foreground">
          <Tag className="size-3.5 text-primary" />
          {couponCode.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={() => {
            onApply(null);
            setValue("");
          }}
          aria-label="Remove promo code"
          className="text-muted-foreground hover:text-destructive"
        >
          <X className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Promo code"
          aria-label="Promo code"
        />
        <Button type="submit" variant="outline" className="shrink-0">
          Apply
        </Button>
      </div>
      {couponResult && !couponResult.valid && <p className="text-xs text-destructive">{couponResult.message}</p>}
    </form>
  );
}
