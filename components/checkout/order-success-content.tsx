"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { useOrderStore } from "@/store/order-store";
import { formatDate, formatPrice } from "@/lib/format";

export function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") ?? "";
  const order = useOrderStore((state) => (orderNumber ? state.getOrder(orderNumber) : undefined));

  if (!order) {
    return (
      <EmptyState icon={PackageSearch} title="We couldn't find that order" description="It may have already been viewed or the link is incorrect.">
        <Button nativeButton={false} render={<Link href="/shop" />}>Continue Shopping</Button>
      </EmptyState>
    );
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <CheckCircle2 className="size-9" />
      </span>
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground">Order Confirmed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thanks for shopping with us. A confirmation email is on its way.
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-5 text-left sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Order Number</p>
          <p className="font-medium text-foreground">{order.orderNumber}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Order Date</p>
          <p className="font-medium text-foreground">{formatDate(order.createdAt)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Estimated Delivery</p>
          <p className="font-medium text-foreground">{formatDate(order.estimatedDelivery)}</p>
        </div>
      </div>

      <div className="flex w-full flex-col divide-y divide-border rounded-2xl border border-border bg-card px-5 text-left">
        {order.items.map((item) => (
          <div key={item.productId} className="flex items-center gap-3 py-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-sm font-medium text-foreground">{item.name}</p>
              <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
            </div>
            <span className="text-sm font-semibold text-foreground">{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
        <div className="flex justify-between py-3 text-base font-semibold text-foreground">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <Button
          variant="outline"
          className="flex-1"
          nativeButton={false}
          render={<Link href={`/track-order?order=${order.orderNumber}`} />}
        >
          Track Order
        </Button>
        <Button className="flex-1" nativeButton={false} render={<Link href="/shop" />}>
          Continue Shopping
        </Button>
      </div>
    </div>
  );
}
