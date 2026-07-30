"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { searchProducts } from "@/services/product-service";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function HeaderSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => (query.trim().length > 1 ? searchProducts(query, 5) : []), [query]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setIsOpen(false);
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        placeholder="Search for pet food, groceries, essentials..."
        className="h-10 rounded-full pl-9"
        aria-label="Search products"
      />
      {isOpen && results.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-lg">
          {results.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="flex items-center gap-3 px-3 py-2 transition-colors hover:bg-muted"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setIsOpen(false)}
            >
              <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="40px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.brand}</p>
              </div>
              <span className="text-sm font-semibold text-foreground">{formatPrice(product.price)}</span>
            </Link>
          ))}
          <button
            type="submit"
            className="block w-full border-t border-border px-3 py-2 text-center text-sm font-medium text-primary hover:bg-muted"
            onMouseDown={(e) => e.preventDefault()}
          >
            See all results for &ldquo;{query}&rdquo;
          </button>
        </div>
      )}
    </form>
  );
}
