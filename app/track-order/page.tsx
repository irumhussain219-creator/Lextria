import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackOrderContent } from "@/components/checkout/track-order-content";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Check the status and estimated delivery of your Lextria order.",
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-center font-heading text-3xl font-bold text-foreground">Track Your Order</h1>
      <Suspense fallback={null}>
        <TrackOrderContent />
      </Suspense>
    </main>
  );
}
