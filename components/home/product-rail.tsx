"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/home/section-heading";
import type { Product } from "@/types/product";

interface ProductRailProps {
  eyebrow?: string;
  title: string;
  description?: string;
  viewAllHref?: string;
  products: Product[];
}

export function ProductRail({ eyebrow, title, description, viewAllHref, products }: ProductRailProps) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} viewAllHref={viewAllHref} />
      <Carousel opts={{ align: "start", dragFree: true }} className="mt-6">
        <CarouselContent>
          {products.map((product) => (
            <CarouselItem key={product.id} className="basis-[78%] sm:basis-[46%] lg:basis-[23%]">
              <ProductCard product={product} className="h-full" />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex" />
        <CarouselNext className="hidden lg:flex" />
      </Carousel>
    </section>
  );
}
