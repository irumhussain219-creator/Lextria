"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { QuantitySelector } from "@/components/shared/quantity-selector";
import { formatPrice } from "@/lib/format";
import type { CartLineWithProduct } from "@/hooks/use-cart";

interface CartLineItemProps {
  line: CartLineWithProduct;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  compact?: boolean;
}

export function CartLineItem({ line, onUpdateQuantity, onRemove, compact = false }: CartLineItemProps) {
  const { product, quantity, lineTotal } = line;

  return (
    <div className="flex gap-3 py-4">
      <Link href={`/products/${product.slug}`} className={compact ? "size-16 shrink-0" : "size-24 shrink-0"}>
        <div className="relative size-full overflow-hidden rounded-xl bg-muted">
          <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="96px" />
        </div>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/products/${product.slug}`} className="line-clamp-2 text-sm font-medium text-foreground hover:text-primary">
            {product.name}
          </Link>
          <button
            type="button"
            onClick={() => onRemove(product.id)}
            aria-label="Remove item"
            className="shrink-0 text-muted-foreground hover:text-destructive"
          >
            <X className="size-4" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground">{product.brand}</p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <QuantitySelector
            value={quantity}
            onChange={(value) => onUpdateQuantity(product.id, value)}
            max={Math.max(1, product.stock)}
            size="sm"
          />
          <span className="text-sm font-semibold text-foreground">{formatPrice(lineTotal)}</span>
        </div>
      </div>
    </div>
  );
}
