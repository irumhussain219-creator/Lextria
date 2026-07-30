import type { Metadata } from "next";
import { WishlistContent } from "@/components/products/wishlist-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Products you've saved for later.",
};

export default function WishlistPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 font-heading text-3xl font-bold text-foreground">Your Wishlist</h1>
      <WishlistContent />
    </main>
  );
}
