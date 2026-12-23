import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#why-choose" },
      { label: "Services", href: "#services" },
      { label: "Products", href: "#products" },
      { label: "Trade Compliance", href: "#compliance" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Sea & Air Freight", href: "#services" },
      { label: "Procurement Services", href: "#procurement" },
      { label: "Supply Chain Operations", href: "#supply-chain" },
      { label: "Warehousing & Support", href: "#warehousing" },
    ],
  },
  {
    title: "Trade Compliance",
    links: [
      { label: "Trade Documentation", href: "#compliance" },
      { label: "Customs Compliance", href: "#compliance" },
      { label: "Quality Assurance", href: "#quality" },
    ],
  },
];

export const footerContact = {
  phoneLabel: "+1 (800) 555-0199",
  phoneHref: "tel:+18005550199",
  emailLabel: "contact@neoncorporate.com",
  emailHref: "mailto:contact@neoncorporate.com",
};

export const footerSocials = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Twitter", href: "https://twitter.com", icon: FaTwitter },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "YouTube", href: "https://youtube.com", icon: FaYoutube },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedinIn },
];

export const footerMeta = {
  brandName: "NEON CORPORATE",
  brandTagline: "GLOBAL TRADE",
  copyright:
    "© 2026 Neon Corporate Global Trade. All rights reserved. Powered by Neon Global Network.",
};
