"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { OrderSummary } from "@/components/cart/order-summary";
import { EmptyState } from "@/components/shared/empty-state";
import { useCart } from "@/hooks/use-cart";

export function CartPageContent() {
  const cart = useCart();
  const { lines, updateQuantity, removeItem } = cart;

  if (lines.length === 0) {
    return (
      <EmptyState icon={ShoppingBag} title="Your cart is empty" description="Looks like you haven't added anything yet.">
        <Button nativeButton={false} render={<Link href="/shop" />}>Start Shopping</Button>
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5">
        {lines.map((line) => (
          <CartLineItem key={line.product.id} line={line} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
        ))}
      </div>
      <OrderSummary cart={cart} />
    </div>
  );
}
