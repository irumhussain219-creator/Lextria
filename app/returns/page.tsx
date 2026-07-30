import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Returns & Refunds",
  description: "Lextria's return and refund policy for pet supplies, grocery, and household essentials.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader title="Returns & Refunds" description="We want you to love what you ordered. Here's how returns work." />
      <article className="prose prose-neutral mx-auto max-w-3xl px-4 py-12 prose-headings:font-heading prose-a:text-primary sm:px-6 lg:px-8">
        <h2>30-Day Return Window</h2>
        <p>
          Most unopened, unused items can be returned within 30 days of delivery for a full refund to your original
          payment method. Items should be returned in their original packaging whenever possible.
        </p>

        <h2>Non-Returnable Items</h2>
        <p>
          For health and safety reasons, opened food items (grocery and pet food) and perishable goods cannot be
          returned unless defective or damaged upon arrival.
        </p>

        <h2>How to Start a Return</h2>
        <ol>
          <li>
            Contact our customer care team at <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a> with your order number.
          </li>
          <li>We&apos;ll send you a prepaid return shipping label within 1 business day.</li>
          <li>Pack the item securely and drop it off at any authorized shipping location.</li>
          <li>Once received and inspected, we&apos;ll process your refund within 5 business days.</li>
        </ol>

        <h2>Refunds</h2>
        <p>
          Refunds are issued to your original payment method. Depending on your bank, it may take 5-10 business days
          for the refund to appear on your statement after it&apos;s processed.
        </p>

        <h2>Damaged or Incorrect Items</h2>
        <p>
          If you receive a damaged, defective, or incorrect item, contact us within 7 days of delivery and we&apos;ll
          arrange a replacement or full refund at no extra cost — no return shipping required.
        </p>

        <h2>Exchanges</h2>
        <p>
          We don&apos;t offer direct exchanges at this time. To get a different size, flavor, or variant, simply
          return your original item for a refund and place a new order.
        </p>
      </article>
    </main>
  );
}
