import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart/cart-page-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review items in your cart, apply promo codes, and proceed to checkout.",
};

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 font-heading text-3xl font-bold text-foreground">Your Cart</h1>
      <CartPageContent />
    </main>
  );
}
