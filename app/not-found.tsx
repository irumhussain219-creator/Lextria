import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeaderSearch } from "@/components/layout/header-search";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Compass className="size-9" />
      </span>
      <div>
        <h1 className="font-heading text-4xl font-bold text-foreground">404</h1>
        <p className="mt-2 text-lg font-medium text-foreground">We couldn&apos;t find that page.</p>
        <p className="mt-1 text-muted-foreground">
          The page you&apos;re looking for may have moved or no longer exists.
        </p>
      </div>
      <div className="w-full max-w-md">
        <HeaderSearch />
      </div>
      <div className="flex gap-3">
        <Button nativeButton={false} render={<Link href="/" />}>
          Back to Home
        </Button>
        <Button variant="outline" nativeButton={false} render={<Link href="/shop" />}>
          Continue Shopping
        </Button>
      </div>
    </main>
  );
}
