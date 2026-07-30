"use client";

import { useMemo } from "react";
import { useCartStore } from "@/store/cart-store";
import { getProductById } from "@/services/product-service";
import { applyCoupon } from "@/services/coupon-service";
import { SITE_CONFIG } from "@/constants/site";
import type { Product } from "@/types/product";

export interface CartLineWithProduct {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export function useCart() {
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const setCoupon = useCartStore((state) => state.setCoupon);
  const clear = useCartStore((state) => state.clear);

  const lines = useMemo<CartLineWithProduct[]>(() => {
    return items
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return { product, quantity: item.quantity, lineTotal: product.price * item.quantity };
      })
      .filter((line): line is CartLineWithProduct => line !== null);
  }, [items]);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  const couponResult = couponCode ? applyCoupon(couponCode, subtotal) : null;
  const discount = couponResult?.valid ? couponResult.discountAmount : 0;

  const shippingWaived = couponCode?.toUpperCase() === "FREESHIP" && couponResult?.valid;
  const shipping = subtotal === 0 || subtotal >= SITE_CONFIG.shipping.freeShippingThreshold || shippingWaived
    ? 0
    : SITE_CONFIG.shipping.standardRate;

  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = Math.round(taxableAmount * SITE_CONFIG.taxRate * 100) / 100;
  const total = Math.max(taxableAmount + shipping + tax, 0);

  return {
    lines,
    itemCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    couponCode,
    couponResult,
    setCoupon,
    addItem,
    removeItem,
    updateQuantity,
    clear,
  };
}
