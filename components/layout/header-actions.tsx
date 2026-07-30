"use client";

import Link from "next/link";
import { Heart, User, Package, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { useWishlistStore } from "@/store/wishlist-store";
import { cn } from "@/lib/utils";

function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex size-4.5 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
      {count > 99 ? "99+" : count}
    </span>
  );
}

export function HeaderActions() {
  const wishlistCount = useWishlistStore((state) => state.productIds.length);

  return (
    <div className="flex items-center gap-1">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Account" className="hidden sm:inline-flex">
              <User className="size-5" />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem render={<Link href="/wishlist" />}>
            <Heart className="size-4" /> Wishlist
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/track-order" />}>
            <Package className="size-4" /> Track an Order
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/contact" />}>
            <LifeBuoy className="size-4" /> Customer Support
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Wishlist"
        className={cn("relative")}
        nativeButton={false}
        render={<Link href="/wishlist" />}
      >
        <Heart className="size-5" />
        <CountBadge count={wishlistCount} />
      </Button>

      <CartDrawer />
    </div>
  );
}
