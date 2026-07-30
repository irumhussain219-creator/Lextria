import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Shipping rates, delivery estimates, and order processing details for Lextria.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader title="Shipping Policy" description="Everything you need to know about how we get your order to you." />
      <article className="prose prose-neutral mx-auto max-w-3xl px-4 py-12 prose-headings:font-heading prose-a:text-primary sm:px-6 lg:px-8">
        <h2>Processing Time</h2>
        <p>Orders are processed and shipped within 1 business day of being placed, Monday through Friday, excluding holidays.</p>

        <h2>Shipping Rates</h2>
        <ul>
          <li>
            <strong>Free Shipping</strong> — on all orders over ${SITE_CONFIG.shipping.freeShippingThreshold}.
          </li>
          <li>
            <strong>Standard Shipping</strong> — a flat rate of ${SITE_CONFIG.shipping.standardRate} on orders under
            the free shipping threshold.
          </li>
        </ul>

        <h2>Delivery Estimates</h2>
        <p>
          Once shipped, most orders arrive within {SITE_CONFIG.shipping.estimateDaysMin}-
          {SITE_CONFIG.shipping.estimateDaysMax} business days, depending on your location within the contiguous
          United States. You&apos;ll receive an email with tracking information as soon as your order ships.
        </p>

        <h2>Shipping Restrictions</h2>
        <p>
          We currently ship to addresses within the 48 contiguous United States. We&apos;re working on expanding to
          Alaska, Hawaii, and U.S. territories — check back soon.
        </p>

        <h2>Order Tracking</h2>
        <p>
          You can check the status of any order at any time on our <a href="/track-order">Track Order</a> page using
          your order number and the email address used at checkout.
        </p>

        <h2>Damaged or Missing Shipments</h2>
        <p>
          If your order arrives damaged or doesn&apos;t arrive at all, contact our customer care team at{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a> within 7 days of the
          expected delivery date, and we&apos;ll make it right.
        </p>
      </article>
    </main>
  );
}
