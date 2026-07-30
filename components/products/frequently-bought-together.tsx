"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

export function FrequentlyBoughtTogether({ product, bundle }: { product: Product; bundle: Product[] }) {
  const allItems = [product, ...bundle];
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(allItems.map((item) => [item.id, true]))
  );
  const addItem = useCartStore((state) => state.addItem);

  if (bundle.length === 0) return null;

  const selectedItems = allItems.filter((item) => checked[item.id]);
  const total = selectedItems.reduce((sum, item) => sum + item.price, 0);

  function handleAddBundle() {
    selectedItems.forEach((item) => addItem(item.id, 1));
    toast.success(`Added ${selectedItems.length} items to cart`);
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="font-heading text-xl font-semibold text-foreground">Frequently Bought Together</h2>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {allItems.map((item, index) => (
          <div key={item.id} className="flex items-center gap-3">
            <div className="flex flex-col items-center gap-2">
              <div className="relative size-20 overflow-hidden rounded-xl bg-muted sm:size-24">
                <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="96px" />
              </div>
              <Label className="flex max-w-24 items-start gap-1.5 text-center text-xs font-normal">
                <Checkbox
                  checked={checked[item.id]}
                  onCheckedChange={(value) => setChecked((prev) => ({ ...prev, [item.id]: !!value }))}
                  disabled={item.id === product.id}
                />
                <Link href={`/products/${item.slug}`} className="line-clamp-2 hover:text-primary">
                  {item.name}
                </Link>
              </Label>
              <span className="text-sm font-semibold text-foreground">{formatPrice(item.price)}</span>
            </div>
            {index < allItems.length - 1 && <Plus className="size-4 shrink-0 text-muted-foreground" />}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground">
          Total for {selectedItems.length} items: <span className="font-semibold text-foreground">{formatPrice(total)}</span>
        </p>
        <Button onClick={handleAddBundle} disabled={selectedItems.length === 0} className="ml-auto">
          Add {selectedItems.length} to Cart
        </Button>
      </div>
    </div>
  );
}
