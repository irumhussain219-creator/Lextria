import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PromoCodeForm } from "@/components/cart/promo-code-form";
import { formatPrice } from "@/lib/format";
import { SITE_CONFIG } from "@/constants/site";
import type { useCart } from "@/hooks/use-cart";

interface OrderSummaryProps {
  cart: ReturnType<typeof useCart>;
  checkoutHref?: string;
}

export function OrderSummary({ cart, checkoutHref = "/checkout" }: OrderSummaryProps) {
  const { subtotal, discount, shipping, tax, total, itemCount, couponCode, couponResult, setCoupon } = cart;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <h2 className="font-heading text-lg font-semibold text-foreground">Order Summary</h2>

      <PromoCodeForm couponCode={couponCode} couponResult={couponResult} onApply={setCoupon} />

      <div className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal ({itemCount} items)</span>
          <span className="text-foreground">{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-muted-foreground">
            <span>Discount</span>
            <span className="text-primary">-{formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-muted-foreground">
          <span>Shipping</span>
          <span className="text-foreground">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Estimated Tax</span>
          <span className="text-foreground">{formatPrice(tax)}</span>
        </div>
      </div>

      {subtotal > 0 && subtotal < SITE_CONFIG.shipping.freeShippingThreshold && (
        <p className="rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
          Add {formatPrice(SITE_CONFIG.shipping.freeShippingThreshold - subtotal)} more for free shipping.
        </p>
      )}

      <div className="flex justify-between border-t border-border pt-4 text-base font-semibold text-foreground">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      <Button
        size="lg"
        className="w-full"
        disabled={itemCount === 0}
        nativeButton={false}
        render={<Link href={checkoutHref} />}
      >
        Proceed to Checkout
      </Button>
    </div>
  );
}
