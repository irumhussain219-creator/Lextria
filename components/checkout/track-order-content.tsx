"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Circle, PackageSearch, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { useOrderStore } from "@/store/order-store";
import { ORDER_STATUS_LABELS } from "@/services/order-service";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/types/order";

const STATUS_SEQUENCE: Order["status"][] = ["processing", "confirmed", "shipped", "out-for-delivery", "delivered"];

export function TrackOrderContent() {
  const searchParams = useSearchParams();
  const getOrder = useOrderStore((state) => state.getOrder);

  const [orderNumber, setOrderNumber] = useState(searchParams.get("order") ?? "");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<Order | null | undefined>(undefined);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const order = getOrder(orderNumber);
    if (order && order.email.trim().toLowerCase() === email.trim().toLowerCase()) {
      setResult(order);
    } else {
      setResult(null);
    }
  }

  const currentStatusIndex = result ? STATUS_SEQUENCE.indexOf(result.status) : -1;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="order-number">Order Number</FieldLabel>
            <Input
              id="order-number"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="LX-123456"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="order-email">Email Address</FieldLabel>
            <Input
              id="order-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </Field>
        </div>
        <Button type="submit" className="gap-1.5 sm:w-fit">
          <Search className="size-4" />
          Track Order
        </Button>
      </form>

      {result === null && (
        <p className="text-center text-sm text-destructive">
          We couldn&apos;t find an order matching that number and email. Please double-check and try again.
        </p>
      )}

      {result && (
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm text-muted-foreground">Order {result.orderNumber}</p>
              <p className="font-heading text-xl font-semibold text-foreground">
                {ORDER_STATUS_LABELS[result.status]}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Estimated delivery <span className="font-medium text-foreground">{formatDate(result.estimatedDelivery)}</span>
            </p>
          </div>

          <ol className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            {STATUS_SEQUENCE.map((status, index) => {
              const isDone = index <= currentStatusIndex;
              return (
                <li key={status} className="flex flex-1 items-center gap-2 sm:flex-col sm:text-center">
                  {isDone ? (
                    <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  ) : (
                    <Circle className="size-5 shrink-0 text-muted-foreground" />
                  )}
                  <span className={isDone ? "text-sm font-medium text-foreground" : "text-sm text-muted-foreground"}>
                    {ORDER_STATUS_LABELS[status]}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col divide-y divide-border border-t border-border pt-2">
            {result.items.map((item) => (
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
          </div>
        </div>
      )}

      {result === undefined && (
        <div className="flex flex-col items-center gap-2 py-6 text-center text-sm text-muted-foreground">
          <PackageSearch className="size-8 text-muted-foreground/50" />
          Enter your order number and email to see the latest status.
        </div>
      )}
    </div>
  );
}
