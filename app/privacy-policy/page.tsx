import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lextria collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader title="Privacy Policy" description="Last updated: July 1, 2026" />
      <article className="prose prose-neutral mx-auto max-w-3xl px-4 py-12 prose-headings:font-heading prose-a:text-primary sm:px-6 lg:px-8">
        <p>
          {SITE_CONFIG.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy and is
          committed to protecting the personal information you share with us. This policy explains what information
          we collect, how we use it, and the choices you have.
        </p>

        <h2>Information We Collect</h2>
        <p>
          When you create an account, place an order, or contact customer support, we may collect your name, email
          address, shipping and billing address, phone number, and payment details. We also automatically collect
          certain information about your device and browsing behavior, such as IP address, browser type, and pages
          visited, to help us improve our site.
        </p>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>To process and fulfill your orders, including shipping and payment processing.</li>
          <li>To communicate with you about your orders, account, and customer support requests.</li>
          <li>To send marketing communications, which you can opt out of at any time.</li>
          <li>To improve our products, services, and website experience.</li>
          <li>To detect and prevent fraud and abuse.</li>
        </ul>

        <h2>How We Share Your Information</h2>
        <p>
          We do not sell your personal information. We may share it with trusted service providers who help us
          operate our business — such as payment processors and shipping carriers — solely for the purpose of
          providing our services to you. We may also disclose information when required by law.
        </p>

        <h2>Cookies</h2>
        <p>
          We use cookies and similar technologies to keep you signed in, remember your cart and preferences, and
          understand how our site is used. You can control cookies through your browser settings.
        </p>

        <h2>Your Choices</h2>
        <p>
          You can access, update, or request deletion of your personal information at any time by contacting us at{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>. You may also unsubscribe
          from marketing emails using the link at the bottom of any email we send.
        </p>

        <h2>Data Security</h2>
        <p>
          We use industry-standard safeguards to protect your information from unauthorized access, alteration, or
          disclosure. No method of transmission over the internet is 100% secure, but we work continuously to protect
          your data.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. We&apos;ll post any changes on this page and update the
          &quot;Last updated&quot; date above.
        </p>

        <h2>Contact Us</h2>
        <p>
          Questions about this policy? Reach out to us at{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a> or {SITE_CONFIG.contact.address}.
        </p>
      </article>
    </main>
  );
}
