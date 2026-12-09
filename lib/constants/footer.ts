export const contactInfo = {
  address: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
  email: "info@dummy.com",
} as const;

// TODO(figma): the footer node names these only "Heading" / "Text Button".
// Replace these placeholder labels once I can fetch the footer node's real text.
export const footerColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Service", href: "/services" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "API", href: "/api" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Facebook", href: "/services" },
      { label: "Instagram", href: "/services" },
      { label: "YouTube", href: "/services" },
      { label: "TikTok", href: "/services" },
      { label: "Telegram", href: "/services" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Sign Up", href: "/sign-up" },
      { label: "Sign In", href: "/sign-in" },
      { label: "Payment Methods", href: "/#payment-methods" },
    ],
  },
] as const;

export const footerLegalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;