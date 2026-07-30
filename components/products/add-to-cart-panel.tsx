"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ShoppingCart, Zap, Truck, Heart, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/shared/quantity-selector";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCompareStore } from "@/store/compare-store";
import { estimatedDeliveryRange } from "@/lib/format";
import { SITE_CONFIG } from "@/constants/site";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export function AddToCartPanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const isWishlisted = useWishlistStore((state) => state.isWishlisted(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const isComparing = useCompareStore((state) => state.isComparing(product.id));
  const toggleCompare = useCompareStore((state) => state.toggle);
  const router = useRouter();
  const outOfStock = product.availability === "out-of-stock";

  function handleAddToCart() {
    addItem(product.id, quantity);
    toast.success(`Added ${quantity} × ${product.name} to cart`);
  }

  function handleBuyNow() {
    addItem(product.id, quantity);
    router.push("/checkout");
  }

  const deliveryRange = estimatedDeliveryRange(
    new Date(),
    SITE_CONFIG.shipping.estimateDaysMin,
    SITE_CONFIG.shipping.estimateDaysMax
  );

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-foreground">Quantity</span>
        <QuantitySelector value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button size="lg" variant="outline" className="flex-1 gap-2" onClick={handleAddToCart} disabled={outOfStock}>
          <ShoppingCart className="size-4" />
          Add to Cart
        </Button>
        <Button size="lg" className="flex-1 gap-2" onClick={handleBuyNow} disabled={outOfStock}>
          <Zap className="size-4" />
          Buy Now
        </Button>
        <Button
          size="lg"
          variant="outline"
          aria-label="Toggle wishlist"
          className={cn("sm:w-11 sm:px-0", isWishlisted && "text-destructive")}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart className={cn("size-4", isWishlisted && "fill-current")} />
        </Button>
        <Button
          size="lg"
          variant="outline"
          aria-label="Toggle compare"
          className={cn("sm:w-11 sm:px-0", isComparing && "text-primary")}
          onClick={() => toggleCompare(product.id)}
        >
          <Scale className="size-4" />
        </Button>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-muted p-3 text-sm text-muted-foreground">
        <Truck className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>
          Estimated delivery <span className="font-medium text-foreground">{deliveryRange}</span>. Free shipping on
          orders over ${SITE_CONFIG.shipping.freeShippingThreshold}.
        </span>
      </div>
    </div>
  );
}
