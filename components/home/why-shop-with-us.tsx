import { Truck, ShieldCheck, RotateCcw, Headset } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

const VALUE_PROPS = [
  {
    icon: Truck,
    title: "Fast, Free Shipping",
    description: `Free shipping on orders over $${SITE_CONFIG.shipping.freeShippingThreshold}, delivered in ${SITE_CONFIG.shipping.estimateDaysMin}-${SITE_CONFIG.shipping.estimateDaysMax} days.`,
  },
  {
    icon: ShieldCheck,
    title: "Quality Guaranteed",
    description: "Every product is vetted for quality before it reaches our shelves.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Not the right fit? Return most items within 30 days, hassle-free.",
  },
  {
    icon: Headset,
    title: "Real Human Support",
    description: "Our customer care team is here for you, every day of the week.",
  },
];

export function WhyShopWithUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-6 rounded-2xl bg-muted p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
        {VALUE_PROPS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-start gap-3">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-6" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
