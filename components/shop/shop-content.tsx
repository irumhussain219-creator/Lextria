"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { FilterSidebar, type ShopFilters } from "@/components/products/filter-sidebar";
import { ProductListing } from "@/components/products/product-listing";
import { EmptyState } from "@/components/shared/empty-state";
import { filterAndSortProducts, getPriceBounds, type SortOption } from "@/services/product-service";
import type { CategorySlug } from "@/types/category";

export function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const priceBounds = useMemo(() => getPriceBounds(), []);

  const initialQuery = searchParams.get("q") ?? "";
  const initialSort = (searchParams.get("sort") as SortOption) ?? "relevance";
  const initialCategory = searchParams.get("category") as CategorySlug | null;
  const initialDeals = searchParams.get("deals") === "true";

  const [filters, setFilters] = useState<ShopFilters>({
    category: initialCategory,
    brands: [],
    priceRange: [priceBounds.min, priceBounds.max],
    minRating: null,
    inStockOnly: false,
    dealsOnly: initialDeals,
  });

  function handleFiltersChange(next: ShopFilters) {
    setFilters(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next.category) params.set("category", next.category);
    else params.delete("category");
    if (next.dealsOnly) params.set("deals", "true");
    else params.delete("deals");
    router.replace(`/shop?${params.toString()}`, { scroll: false });
  }

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts({
        category: filters.category ?? undefined,
        brands: filters.brands.length ? filters.brands : undefined,
        minPrice: filters.priceRange[0],
        maxPrice: filters.priceRange[1],
        minRating: filters.minRating ?? undefined,
        inStockOnly: filters.inStockOnly || undefined,
        dealsOnly: filters.dealsOnly || undefined,
        query: initialQuery || undefined,
      }),
    [filters, initialQuery]
  );

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground">
          {initialQuery ? `Results for "${initialQuery}"` : "Shop All Products"}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {initialQuery
            ? `${filteredProducts.length} products match your search.`
            : "Browse our full catalog of pet supplies, grocery, and household essentials."}
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="hidden lg:block">
          <FilterSidebar filters={filters} onChange={handleFiltersChange} priceBounds={priceBounds} />
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" className="gap-1.5 lg:hidden">
                <SlidersHorizontal className="size-4" />
                Filters
              </Button>
            }
          />
          <SheetContent side="left" className="w-[320px] overflow-y-auto p-4">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <FilterSidebar filters={filters} onChange={handleFiltersChange} priceBounds={priceBounds} />
          </SheetContent>
        </Sheet>

        <div className="min-w-0 flex-1">
          {filteredProducts.length === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="No products match these filters"
              description="Try adjusting or clearing your filters to see more results."
            />
          ) : (
            <ProductListing products={filteredProducts} defaultSort={initialSort} />
          )}
        </div>
      </div>
    </div>
  );
}
