import { BRANDS } from "@/constants/brands";
import { SectionHeading } from "@/components/home/section-heading";

export function BrandsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Trusted Partners" title="Brands we carry" />
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {BRANDS.map((brand) => (
          <div
            key={brand.name}
            className="flex h-20 items-center justify-center rounded-xl border border-border bg-card px-4 text-center font-heading text-sm font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {brand.name}
          </div>
        ))}
      </div>
    </section>
  );
}
