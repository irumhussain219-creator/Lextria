import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { placeholderImage } from "@/lib/placeholder-image";

const PROMOTIONS = [
  {
    id: "promo-pet",
    title: "Summer Pet Essentials",
    description: "Save on food, treats, and gear all season long.",
    ctaLabel: "Shop the Sale",
    href: "/shop?category=pet-supplies&deals=true",
    image: placeholderImage("promo-summer-pet", 900, 600),
  },
  {
    id: "promo-pantry",
    title: "Stock the Pantry Bundle",
    description: "Everyday grocery staples, bundled and discounted.",
    ctaLabel: "Shop Grocery Deals",
    href: "/shop?category=grocery&deals=true",
    image: placeholderImage("promo-pantry-bundle", 900, 600),
  },
];

export function SeasonalPromotions() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {PROMOTIONS.map((promo) => (
          <Link
            key={promo.id}
            href={promo.href}
            className="group relative flex h-64 items-end overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-xl"
          >
            <Image
              src={promo.image}
              alt={promo.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="relative flex flex-col gap-2 p-6 text-white">
              <h3 className="font-heading text-2xl font-semibold">{promo.title}</h3>
              <p className="text-white/85">{promo.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium">
                {promo.ctaLabel}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
