import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderSuccessContent } from "@/components/checkout/order-success-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your order has been placed successfully.",
};

export default function OrderSuccessPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
      <Suspense fallback={null}>
        <OrderSuccessContent />
      </Suspense>
    </main>
  );
}
