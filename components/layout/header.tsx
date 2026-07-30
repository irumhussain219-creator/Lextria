import Link from "next/link";
import { PromoBanner } from "@/components/layout/promo-banner";
import { MobileNav } from "@/components/layout/mobile-nav";
import { CategoriesDropdown } from "@/components/layout/categories-dropdown";
import { MegaMenu } from "@/components/layout/mega-menu";
import { HeaderSearch } from "@/components/layout/header-search";
import { LocationPopover } from "@/components/layout/location-popover";
import { HeaderActions } from "@/components/layout/header-actions";
import { SITE_CONFIG } from "@/constants/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <PromoBanner />
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <MobileNav />
        <Link href="/" className="mr-1 shrink-0">
          <span className="font-heading text-2xl font-bold text-foreground">{SITE_CONFIG.name}</span>
        </Link>
        <div className="hidden lg:block">
          <CategoriesDropdown />
        </div>
        <HeaderSearch className="hidden flex-1 md:block" />
        <div className="ml-auto flex items-center gap-1">
          <LocationPopover />
          <HeaderActions />
        </div>
      </div>
      <div className="hidden border-t border-border/60 lg:block">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MegaMenu />
        </div>
      </div>
      <div className="border-t border-border/60 px-4 py-2.5 md:hidden">
        <HeaderSearch />
      </div>
    </header>
  );
}
