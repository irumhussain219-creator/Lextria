import { NewsletterForm } from "@/components/layout/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center sm:px-12">
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-secondary/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-3">
          <h2 className="font-heading text-3xl font-semibold text-primary-foreground">
            Get 10% off your first order
          </h2>
          <p className="text-primary-foreground/85">
            Join our newsletter for early access to deals, new arrivals, and seasonal promotions.
          </p>
          <div className="mt-2 w-full max-w-sm">
            <NewsletterForm inverted />
          </div>
        </div>
      </div>
    </section>
  );
}
