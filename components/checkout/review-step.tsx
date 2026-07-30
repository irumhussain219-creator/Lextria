"use client";

import Image from "next/image";
import { useFormContext } from "react-hook-form";
import { formatPrice } from "@/lib/format";
import type { CheckoutValues } from "@/lib/validations/checkout";
import type { CartLineWithProduct } from "@/hooks/use-cart";

const PAYMENT_LABELS: Record<CheckoutValues["paymentMethod"], string> = {
  "credit-card": "Credit / Debit Card",
  paypal: "PayPal",
  "apple-pay": "Apple Pay",
};

export function ReviewStep({ lines }: { lines: CartLineWithProduct[] }) {
  const { getValues } = useFormContext<CheckoutValues>();
  const values = getValues();

  const billing = values.billingSameAsShipping
    ? {
        fullName: values.shippingFullName,
        line1: values.shippingLine1,
        line2: values.shippingLine2,
        city: values.shippingCity,
        state: values.shippingState,
        zip: values.shippingZip,
      }
    : {
        fullName: values.billingFullName,
        line1: values.billingLine1,
        line2: values.billingLine2,
        city: values.billingCity,
        state: values.billingState,
        zip: values.billingZip,
      };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-heading text-xl font-semibold text-foreground">Review Your Order</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-4 text-sm">
          <p className="mb-1 font-medium text-foreground">Shipping Address</p>
          <p className="text-muted-foreground">{values.shippingEmail}</p>
          <p className="text-muted-foreground">{values.shippingFullName}</p>
          <p className="text-muted-foreground">
            {values.shippingLine1}
            {values.shippingLine2 ? `, ${values.shippingLine2}` : ""}
          </p>
          <p className="text-muted-foreground">
            {values.shippingCity}, {values.shippingState} {values.shippingZip}
          </p>
          <p className="text-muted-foreground">{values.shippingPhone}</p>
        </div>
        <div className="rounded-xl border border-border p-4 text-sm">
          <p className="mb-1 font-medium text-foreground">Billing Address</p>
          <p className="text-muted-foreground">{billing.fullName}</p>
          <p className="text-muted-foreground">
            {billing.line1}
            {billing.line2 ? `, ${billing.line2}` : ""}
          </p>
          <p className="text-muted-foreground">
            {billing.city}, {billing.state} {billing.zip}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border p-4 text-sm">
        <p className="mb-1 font-medium text-foreground">Payment Method</p>
        <p className="text-muted-foreground">
          {PAYMENT_LABELS[values.paymentMethod]}
          {values.paymentMethod === "credit-card" && values.cardNumber
            ? ` ending in ${values.cardNumber.replace(/\s+/g, "").slice(-4)}`
            : ""}
        </p>
      </div>

      <div className="flex flex-col divide-y divide-border rounded-xl border border-border px-4">
        {lines.map((line) => (
          <div key={line.product.id} className="flex items-center gap-3 py-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image src={line.product.images[0]} alt={line.product.name} fill className="object-cover" sizes="56px" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-sm font-medium text-foreground">{line.product.name}</p>
              <p className="text-xs text-muted-foreground">Qty {line.quantity}</p>
            </div>
            <span className="text-sm font-semibold text-foreground">{formatPrice(line.lineTotal)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
