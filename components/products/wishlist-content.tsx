"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { EmptyState } from "@/components/shared/empty-state";
import { useWishlistStore } from "@/store/wishlist-store";
import { getProductsByIds } from "@/services/product-service";

export function WishlistContent() {
  const productIds = useWishlistStore((state) => state.productIds);
  const products = getProductsByIds(productIds);

  if (products.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Save products you love to find them here later."
      >
        <Button nativeButton={false} render={<Link href="/shop" />}>Explore Products</Button>
      </EmptyState>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
