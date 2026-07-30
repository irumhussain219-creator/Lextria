import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopContent } from "@/components/shop/shop-content";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse pet supplies, grocery, and household essentials with filters for category, brand, price, and rating.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense fallback={null}>
        <ShopContent />
      </Suspense>
    </main>
  );
}
