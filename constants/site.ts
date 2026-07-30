export const SITE_CONFIG = {
  name: "Lextria",
  tagline: "Everyday essentials, elevated.",
  description:
    "Lextria is a premium American retail destination for pet supplies, grocery, and household essentials — curated quality, delivered fast.",
  url: "https://www.lextria.com",
  ogImage: "https://picsum.photos/seed/lextria-og/1200/630",
  currency: "USD",
  contact: {
    email: "support@lextria.com",
    phone: "+1 (800) 555-0142",
    address: "148 Commerce Street, Wilmington, DE 19801",
  },
  social: {
    instagram: "https://instagram.com/lextria",
    facebook: "https://facebook.com/lextria",
    twitter: "https://twitter.com/lextria",
    pinterest: "https://pinterest.com/lextria",
  },
  shipping: {
    freeShippingThreshold: 49,
    standardRate: 5.99,
    estimateDaysMin: 3,
    estimateDaysMax: 6,
  },
  taxRate: 0.07,
} as const;
