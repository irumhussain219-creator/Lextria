import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Lextria customer care team.",
  alternates: { canonical: "/contact" },
};

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: SITE_CONFIG.contact.email, href: `mailto:${SITE_CONFIG.contact.email}` },
  { icon: Phone, label: "Phone", value: SITE_CONFIG.contact.phone, href: `tel:${SITE_CONFIG.contact.phone}` },
  { icon: MapPin, label: "Address", value: SITE_CONFIG.contact.address },
  { icon: Clock, label: "Hours", value: "Mon-Fri, 8am-6pm ET" },
];

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col pb-20">
      <PageHeader title="Contact Us" description="Questions about an order, a product, or anything else? We're here to help." />

      <section className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <div className="flex flex-col gap-5">
          {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                {href ? (
                  <a href={href} className="font-medium text-foreground hover:text-primary">
                    {value}
                  </a>
                ) : (
                  <p className="font-medium text-foreground">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">Send us a message</h2>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
