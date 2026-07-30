"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCompareStore } from "@/store/compare-store";
import { useUserStore } from "@/store/user-store";
import { useOrderStore } from "@/store/order-store";

export function StoreHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useCompareStore.persist.rehydrate();
    useUserStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
  }, []);

  return null;
}
