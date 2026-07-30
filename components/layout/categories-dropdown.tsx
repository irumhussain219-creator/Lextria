"use client";

import Link from "next/link";
import { Menu, PawPrint, ShoppingBasket, Home, ChevronRight } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/constants/categories";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  PawPrint,
  ShoppingBasket,
  Home,
};

export function CategoriesDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="sm" className="gap-1.5">
            <Menu className="size-4" />
            All Categories
          </Button>
        }
      />
      <DropdownMenuContent className="w-56">
        {CATEGORIES.map((category) => {
          const Icon = ICONS[category.icon];
          return (
            <DropdownMenuSub key={category.slug}>
              <DropdownMenuSubTrigger className="gap-2">
                {Icon && <Icon className="size-4 text-primary" />}
                {category.name}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-56">
                <DropdownMenuItem render={<Link href={`/categories/${category.slug}`} />} className="font-medium">
                  All {category.name}
                </DropdownMenuItem>
                {category.subcategories.map((sub) => (
                  <DropdownMenuItem
                    key={sub.slug}
                    render={<Link href={`/categories/${category.slug}/${sub.slug}`} />}
                  >
                    <ChevronRight className="size-3.5 text-muted-foreground" />
                    {sub.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
