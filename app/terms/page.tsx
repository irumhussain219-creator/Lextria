import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing your use of Lextria.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader title="Terms of Service" description="Last updated: July 1, 2026" />
      <article className="prose prose-neutral mx-auto max-w-3xl px-4 py-12 prose-headings:font-heading prose-a:text-primary sm:px-6 lg:px-8">
        <p>
          Welcome to {SITE_CONFIG.name}. By accessing or using our website, you agree to be bound by these Terms of
          Service. Please read them carefully before placing an order.
        </p>

        <h2>Use of Our Site</h2>
        <p>
          You must be at least 18 years old, or the age of majority in your jurisdiction, to place an order. You
          agree to provide accurate, current information when creating an account or completing a purchase, and to
          use our site only for lawful purposes.
        </p>

        <h2>Products and Pricing</h2>
        <p>
          We make every effort to display accurate product information, pricing, and availability. Occasionally,
          errors may occur; if we discover a pricing or listing error after you&apos;ve placed an order, we will
          contact you before shipping to confirm whether you&apos;d like to proceed at the corrected price.
        </p>

        <h2>Orders and Payment</h2>
        <p>
          All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order
          for reasons including suspected fraud, pricing errors, or inventory issues. Payment is processed securely
          at the time of order.
        </p>

        <h2>Shipping and Delivery</h2>
        <p>
          Estimated delivery times are provided in good faith but are not guaranteed. See our{" "}
          <a href="/shipping-policy">Shipping Policy</a> for full details.
        </p>

        <h2>Returns</h2>
        <p>
          Our return policy is outlined in full on our <a href="/returns">Returns</a> page. By placing an order, you
          agree to the terms described there.
        </p>

        <h2>Intellectual Property</h2>
        <p>
          All content on this site — including text, graphics, logos, and product images — is the property of{" "}
          {SITE_CONFIG.name} or its licensors and may not be used without written permission.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, {SITE_CONFIG.name} shall not be liable for any indirect,
          incidental, or consequential damages arising from your use of our site or products.
        </p>

        <h2>Changes to These Terms</h2>
        <p>
          We may revise these Terms of Service from time to time. Continued use of our site after changes are posted
          constitutes acceptance of the updated terms.
        </p>

        <h2>Contact Us</h2>
        <p>
          Questions about these terms? Contact us at{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>.
        </p>
      </article>
    </main>
  );
}
