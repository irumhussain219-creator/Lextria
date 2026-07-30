export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: "What areas do you ship to?",
    answer: "We currently ship to all 50 U.S. states via standard ground shipping. We do not yet ship internationally.",
  },
  {
    question: "How long does shipping take?",
    answer: "Most orders arrive within 3-6 business days of being placed. You'll receive a tracking link by email as soon as your order ships.",
  },
  {
    question: "Is shipping free?",
    answer: "Yes — orders over $49 ship free. Orders under that threshold have a flat $5.99 shipping rate.",
  },
  {
    question: "How do I track my order?",
    answer: "Visit the Track Order page and enter your order number along with the email used at checkout to see the latest status.",
  },
  {
    question: "What is your return policy?",
    answer: "Most items can be returned within 30 days of delivery for a full refund, provided they're unused and in original packaging. See our Returns page for full details.",
  },
  {
    question: "Do you offer a satisfaction guarantee?",
    answer: "Yes. If you're not happy with a purchase for any reason, reach out to our customer care team and we'll make it right.",
  },
  {
    question: "How do I apply a promo code?",
    answer: "Enter your promo code in the 'Promo code' field on the Cart or Checkout page, then select Apply. The discount will be reflected in your order total immediately.",
  },
  {
    question: "Can I change or cancel my order after placing it?",
    answer: "Orders begin processing quickly, so changes can't always be guaranteed. Contact our support team as soon as possible and we'll do our best to help.",
  },
  {
    question: "Are your grocery products organic?",
    answer: "Many of our grocery items are certified organic — look for the 'USDA Organic' specification on the product page, or browse our dedicated Organic Foods category.",
  },
  {
    question: "Do you offer subscriptions or recurring orders?",
    answer: "Not yet, but it's on our roadmap! For now, reordering favorites from your order history is quick and easy.",
  },
];
