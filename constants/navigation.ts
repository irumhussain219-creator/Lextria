export interface NavLink {
  label: string;
  href: string;
}

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Pet Supplies", href: "/categories/pet-supplies" },
  { label: "Grocery", href: "/categories/grocery" },
  { label: "Household", href: "/categories/household-essentials" },
  { label: "Deals", href: "/shop?deals=true" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_LINKS: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Pet Supplies", href: "/categories/pet-supplies" },
      { label: "Grocery", href: "/categories/grocery" },
      { label: "Household Essentials", href: "/categories/household-essentials" },
      { label: "Today's Deals", href: "/shop?deals=true" },
      { label: "New Arrivals", href: "/shop?sort=newest" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Returns", href: "/returns" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export const ACCOUNT_LINKS: NavLink[] = [
  { label: "My Account", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Track Order", href: "/track-order" },
];
