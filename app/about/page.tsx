import type { Metadata } from "next";
import { Leaf, HeartHandshake, ShieldCheck, Truck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Lextria's mission to bring premium pet supplies, grocery, and household essentials to homes across the United States.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: Leaf,
    title: "Thoughtfully Curated",
    description: "Every product on Lextria is vetted for quality before it ever reaches our shelves — no filler, no gimmicks.",
  },
  {
    icon: HeartHandshake,
    title: "Built Around You",
    description: "From pet parents to home cooks, we design our catalog and service around real everyday needs.",
  },
  {
    icon: ShieldCheck,
    title: "Trust, Guaranteed",
    description: "Transparent pricing, honest reviews, and a hassle-free returns policy — always.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Fast, dependable shipping across the contiguous United States, with real-time order tracking.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader
        title="Everyday essentials, elevated."
        description={`${SITE_CONFIG.name} is a premium American retail destination for pet supplies, grocery, and household essentials.`}
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 text-muted-foreground">
          <p>
            {SITE_CONFIG.name} started with a simple frustration: finding genuinely good everyday products shouldn&apos;t
            mean scrolling through pages of confusing options, inflated prices, or products that don&apos;t live up to
            their reviews. We set out to build a single destination for the things households across the country buy
            every week — for their pets, their pantry, and their homes.
          </p>
          <p>
            Today, {SITE_CONFIG.name} curates hundreds of products across pet supplies, grocery, and household
            essentials, each one selected for quality, value, and real-world usefulness. We work directly with trusted
            brands and manufacturers to keep our catalog fresh, our prices fair, and our shipping fast.
          </p>
          <p>
            We&apos;re a small team based in Wilmington, Delaware, obsessed with the details that make everyday
            shopping feel effortless — from packaging that arrives intact to customer support that actually helps.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-2xl font-semibold text-foreground">What We Stand For</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
