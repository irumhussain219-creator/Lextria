"use client";

import Link from "next/link";
import { ShoppingCart, ShoppingBag } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { EmptyState } from "@/components/shared/empty-state";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/hooks/use-cart";

function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex size-4.5 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
      {count > 99 ? "99+" : count}
    </span>
  );
}

export function CartDrawer() {
  const { lines, itemCount, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Cart" className="relative">
            <ShoppingCart className="size-5" />
            <CountBadge count={itemCount} />
          </Button>
        }
      />
      <SheetContent side="right" className="flex w-[380px] flex-col p-0">
        <SheetHeader>
          <SheetTitle>Your Cart ({itemCount})</SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 items-center justify-center px-4">
            <EmptyState icon={ShoppingBag} title="Your cart is empty" description="Start adding products you love.">
              <Button nativeButton={false} render={<Link href="/shop" />}>Start Shopping</Button>
            </EmptyState>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-border overflow-y-auto px-4">
              {lines.map((line) => (
                <CartLineItem
                  key={line.product.id}
                  line={line}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                  compact
                />
              ))}
            </div>
            <SheetFooter className="gap-3 border-t border-border">
              <div className="flex items-center justify-between text-sm font-medium text-foreground">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">Shipping and tax calculated at checkout.</p>
              <Button className="w-full" nativeButton={false} render={<Link href="/cart" />}>
                View Cart
              </Button>
              <Button variant="outline" className="w-full" nativeButton={false} render={<Link href="/checkout" />}>
                Checkout
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
