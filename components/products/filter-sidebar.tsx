"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/shared/star-rating";
import { CATEGORIES } from "@/constants/categories";
import { BRANDS } from "@/constants/brands";
import { formatPrice } from "@/lib/format";
import type { CategorySlug } from "@/types/category";

const RATING_TIERS = [4, 3, 2] as const;

export interface ShopFilters {
  category: CategorySlug | null;
  brands: string[];
  priceRange: [number, number];
  minRating: number | null;
  inStockOnly: boolean;
  dealsOnly: boolean;
}

interface FilterSidebarProps {
  filters: ShopFilters;
  onChange: (filters: ShopFilters) => void;
  priceBounds: { min: number; max: number };
}

export function FilterSidebar({ filters, onChange, priceBounds }: FilterSidebarProps) {
  const availableBrands = filters.category ? BRANDS.filter((b) => b.categories.includes(filters.category!)) : BRANDS;

  function update(partial: Partial<ShopFilters>) {
    onChange({ ...filters, ...partial });
  }

  function toggleBrand(brand: string) {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    update({ brands: next });
  }

  function resetFilters() {
    onChange({
      category: null,
      brands: [],
      priceRange: [priceBounds.min, priceBounds.max],
      minRating: null,
      inStockOnly: false,
      dealsOnly: false,
    });
  }

  return (
    <aside className="flex w-full flex-col gap-4 lg:w-64 lg:shrink-0">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold text-foreground">Filters</h2>
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          Clear all
        </Button>
      </div>

      <Accordion defaultValue={["category", "price", "brand", "rating", "availability"]}>
        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <RadioGroup
              value={filters.category ?? "all"}
              onValueChange={(value) => update({ category: value === "all" ? null : (value as CategorySlug), brands: [] })}
              className="flex flex-col gap-2.5"
            >
              <Label className="flex items-center gap-2 font-normal">
                <RadioGroupItem value="all" /> All Categories
              </Label>
              {CATEGORIES.map((category) => (
                <Label key={category.slug} className="flex items-center gap-2 font-normal">
                  <RadioGroupItem value={category.slug} /> {category.name}
                </Label>
              ))}
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 pt-1">
            <Slider
              min={priceBounds.min}
              max={priceBounds.max}
              step={1}
              value={filters.priceRange}
              onValueChange={(value) => update({ priceRange: value as [number, number] })}
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{formatPrice(filters.priceRange[0])}</span>
              <span>{formatPrice(filters.priceRange[1])}</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="brand">
          <AccordionTrigger>Brand</AccordionTrigger>
          <AccordionContent>
            <div className="flex max-h-48 flex-col gap-2.5 overflow-y-auto pr-1">
              {availableBrands.map((brand) => (
                <Label key={brand.name} className="flex items-center gap-2 font-normal">
                  <Checkbox
                    checked={filters.brands.includes(brand.name)}
                    onCheckedChange={() => toggleBrand(brand.name)}
                  />
                  {brand.name}
                </Label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rating">
          <AccordionTrigger>Customer Rating</AccordionTrigger>
          <AccordionContent>
            <RadioGroup
              value={filters.minRating != null ? String(filters.minRating) : "any"}
              onValueChange={(value) => update({ minRating: value === "any" ? null : Number(value) })}
              className="flex flex-col gap-2.5"
            >
              <Label className="flex items-center gap-2 font-normal">
                <RadioGroupItem value="any" /> Any Rating
              </Label>
              {RATING_TIERS.map((tier) => (
                <Label key={tier} className="flex items-center gap-2 font-normal">
                  <RadioGroupItem value={String(tier)} />
                  <StarRating rating={tier} size="sm" />
                  <span>&amp; Up</span>
                </Label>
              ))}
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="availability">
          <AccordionTrigger>Availability</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-2.5">
            <Label className="flex items-center gap-2 font-normal">
              <Checkbox checked={filters.inStockOnly} onCheckedChange={(checked) => update({ inStockOnly: !!checked })} />
              In Stock Only
            </Label>
            <Label className="flex items-center gap-2 font-normal">
              <Checkbox checked={filters.dealsOnly} onCheckedChange={(checked) => update({ dealsOnly: !!checked })} />
              Deals Only
            </Label>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}
