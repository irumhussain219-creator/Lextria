"use client";

import Image from "next/image";
import Link from "next/link";
import { PawPrint, ShoppingBasket, Home, ArrowRight } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { CATEGORIES } from "@/constants/categories";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  PawPrint,
  ShoppingBasket,
  Home,
};

export function MegaMenu() {
  return (
    <NavigationMenu className="max-w-none justify-start">
      <NavigationMenuList className="gap-1">
        {CATEGORIES.map((category) => {
          const Icon = ICONS[category.icon];
          return (
            <NavigationMenuItem key={category.slug}>
              <NavigationMenuTrigger className="gap-1.5">
                {Icon && <Icon className="size-4 text-primary" />}
                {category.name}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[560px] grid-cols-[1.1fr_1fr] gap-6 p-5">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    {category.subcategories.map((sub) => (
                      <NavigationMenuLink
                        key={sub.slug}
                        render={<Link href={`/categories/${category.slug}/${sub.slug}`} />}
                        className="flex-col items-start gap-0.5"
                      >
                        <span className="font-medium text-foreground">{sub.name}</span>
                        <span className="line-clamp-1 text-xs text-muted-foreground">{sub.description}</span>
                      </NavigationMenuLink>
                    ))}
                    <NavigationMenuLink
                      render={<Link href={`/categories/${category.slug}`} />}
                      className="col-span-2 mt-1 justify-between font-medium text-primary"
                    >
                      Shop all {category.name}
                      <ArrowRight className="size-3.5" />
                    </NavigationMenuLink>
                  </div>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="group relative overflow-hidden rounded-xl bg-muted"
                  >
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="240px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-heading text-lg font-semibold text-white">
                      {category.name}
                    </span>
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
