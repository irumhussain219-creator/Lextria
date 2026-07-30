import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import { FOOTER_LINKS } from "@/constants/navigation";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { InstagramIcon, FacebookIcon, XIcon, PinterestIcon } from "@/components/shared/social-icons";

const SOCIAL_LINKS = [
  { href: SITE_CONFIG.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SITE_CONFIG.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: SITE_CONFIG.social.twitter, label: "X", Icon: XIcon },
  { href: SITE_CONFIG.social.pinterest, label: "Pinterest", Icon: PinterestIcon },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="font-heading text-2xl font-bold text-foreground">{SITE_CONFIG.name}</span>
            <p className="max-w-xs text-sm text-muted-foreground">{SITE_CONFIG.description}</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href={`tel:${SITE_CONFIG.contact.phone}`} className="flex items-center gap-2 hover:text-primary">
                <Phone className="size-4 text-primary" /> {SITE_CONFIG.contact.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center gap-2 hover:text-primary">
                <Mail className="size-4 text-primary" /> {SITE_CONFIG.contact.email}
              </a>
              <span className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> {SITE_CONFIG.contact.address}
              </span>
            </div>
            <div className="flex gap-2 pt-1">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((section) => (
            <div key={section.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">Join our newsletter</h3>
            <p className="text-sm text-muted-foreground">Get 10% off your first order plus exclusive deals.</p>
          </div>
          <div className="w-full sm:w-80">
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Made for the United States market. Prices shown in USD.</p>
        </div>
      </div>
    </footer>
  );
}
