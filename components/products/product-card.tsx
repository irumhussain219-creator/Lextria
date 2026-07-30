"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Scale, Eye, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/shared/star-rating";
import { PriceDisplay } from "@/components/shared/price-display";
import { AvailabilityIndicator } from "@/components/shared/availability-indicator";
import { QuickViewDialog } from "@/components/products/quick-view-dialog";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCompareStore } from "@/store/compare-store";
import { getDiscountPercentage, type Product } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const isWishlisted = useWishlistStore((state) => state.isWishlisted(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const isComparing = useCompareStore((state) => state.isComparing(product.id));
  const toggleCompare = useCompareStore((state) => state.toggle);

  const discount = getDiscountPercentage(product);
  const badge = discount > 0 ? `-${discount}%` : product.isBestSeller ? "Best Seller" : product.isNewArrival ? "New" : null;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product.id, 1);
    toast.success(`Added ${product.name} to cart`);
  }

  function handleToggleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    toggleWishlist(product.id);
    toast(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  }

  function handleToggleCompare(e: React.MouseEvent) {
    e.preventDefault();
    toggleCompare(product.id);
  }

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg",
          className
        )}
      >
        <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {badge && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground shadow-sm">{badge}</Badge>
          )}

          <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label="Toggle wishlist"
              className={cn(
                "flex size-9 items-center justify-center rounded-full bg-background/90 shadow-sm backdrop-blur transition-colors hover:bg-background",
                isWishlisted && "text-destructive"
              )}
            >
              <Heart className={cn("size-4", isWishlisted && "fill-current")} />
            </button>
            <button
              type="button"
              onClick={handleToggleCompare}
              aria-label="Toggle compare"
              className={cn(
                "flex size-9 items-center justify-center rounded-full bg-background/90 shadow-sm backdrop-blur transition-colors hover:bg-background",
                isComparing && "text-primary"
              )}
            >
              <Scale className="size-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setQuickViewOpen(true);
              }}
              aria-label="Quick view"
              className="flex size-9 items-center justify-center rounded-full bg-background/90 shadow-sm backdrop-blur transition-colors hover:bg-background"
            >
              <Eye className="size-4" />
            </button>
          </div>
        </Link>

        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-primary">{product.brand}</p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="line-clamp-2 font-medium leading-snug text-foreground transition-colors hover:text-primary">
              {product.name}
            </h3>
          </Link>
          <p className="line-clamp-1 text-sm text-muted-foreground">{product.shortDescription}</p>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          <div className="mt-1 flex items-center justify-between gap-2">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} />
            <AvailabilityIndicator availability={product.availability} />
          </div>
          <Button
            className="mt-3 w-full gap-1.5"
            onClick={handleAddToCart}
            disabled={product.availability === "out-of-stock"}
          >
            <ShoppingCart className="size-4" />
            {product.availability === "out-of-stock" ? "Out of Stock" : "Add to Cart"}
          </Button>
        </div>
      </motion.div>
      <QuickViewDialog product={product} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </>
  );
}
