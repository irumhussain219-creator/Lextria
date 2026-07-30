"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, PawPrint, ShoppingBasket, Home as HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { HeaderSearch } from "@/components/layout/header-search";
import { CATEGORIES } from "@/constants/categories";
import { MAIN_NAV } from "@/constants/navigation";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  PawPrint,
  ShoppingBasket,
  Home: HomeIcon,
};

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
            <Menu className="size-5" />
          </Button>
        }
      />
      <SheetContent side="left" className="w-[320px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-heading text-xl">Lextria</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4 pb-6">
          <HeaderSearch />
          <Separator />
          <Accordion className="w-full">
            {CATEGORIES.map((category) => {
              const Icon = ICONS[category.icon];
              return (
                <AccordionItem key={category.slug} value={category.slug}>
                  <AccordionTrigger className="gap-2">
                    {Icon && <Icon className="size-4 text-primary" />}
                    {category.name}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-1">
                      <Link
                        href={`/categories/${category.slug}`}
                        className="rounded-md px-2 py-1.5 text-sm font-medium text-primary hover:bg-muted"
                        onClick={() => setOpen(false)}
                      >
                        Shop all {category.name}
                      </Link>
                      {category.subcategories.map((sub) => (
                        <Link
                          key={sub.slug}
                          href={`/categories/${category.slug}/${sub.slug}`}
                          className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          onClick={() => setOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
          <Separator />
          <div className="flex flex-col gap-1">
            {MAIN_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2 text-sm font-medium text-foreground hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
