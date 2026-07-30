"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/shared/star-rating";
import { PriceDisplay } from "@/components/shared/price-display";
import { AvailabilityIndicator } from "@/components/shared/availability-indicator";
import { QuantitySelector } from "@/components/shared/quantity-selector";
import { useCartStore } from "@/store/cart-store";
import { getDiscountPercentage, type Product } from "@/types/product";

interface QuickViewDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewDialog({ product, open, onOpenChange }: QuickViewDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const discount = getDiscountPercentage(product);

  function handleAddToCart() {
    addItem(product.id, quantity);
    toast.success(`Added ${quantity} × ${product.name} to cart`);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">{product.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 640px) 100vw, 320px" />
            {discount > 0 && (
              <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">-{discount}%</Badge>
            )}
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">{product.brand}</p>
              <StarRating rating={product.rating} reviewCount={product.reviewCount} className="mt-1" />
            </div>
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="lg" />
            <AvailabilityIndicator availability={product.availability} />
            <p className="text-sm text-muted-foreground">{product.shortDescription}</p>
            <div className="mt-auto flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-3">
                <QuantitySelector value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
                <Button
                  className="flex-1"
                  onClick={handleAddToCart}
                  disabled={product.availability === "out-of-stock"}
                >
                  Add to Cart
                </Button>
              </div>
              <Button variant="outline" nativeButton={false} render={<Link href={`/products/${product.slug}`} />}>
                View Full Details
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
