import { PromoCodeForm } from "@/components/cart/promo-code-form";
import { formatPrice } from "@/lib/format";
import type { useCart } from "@/hooks/use-cart";

export function CheckoutSummary({ cart }: { cart: ReturnType<typeof useCart> }) {
  const { lines, subtotal, discount, shipping, tax, total, itemCount, couponCode, couponResult, setCoupon } = cart;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <h2 className="font-heading text-lg font-semibold text-foreground">Order Summary</h2>

      <div className="flex max-h-64 flex-col gap-3 overflow-y-auto">
        {lines.map((line) => (
          <div key={line.product.id} className="flex items-center justify-between gap-2 text-sm">
            <span className="line-clamp-1 text-muted-foreground">
              {line.quantity} × {line.product.name}
            </span>
            <span className="shrink-0 font-medium text-foreground">{formatPrice(line.lineTotal)}</span>
          </div>
        ))}
      </div>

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

      <div className="flex justify-between border-t border-border pt-4 text-base font-semibold text-foreground">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  );
}
