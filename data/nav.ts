export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Services",
    href: "/services-page",
    children: [
      { label: "Roof Repair", href: "/roof-repair" },
      { label: "Full Roof Replacement", href: "/roof-replacement" },
      { label: "Flat Roof Services", href: "/flat-roof-services" },
      { label: "Specialty Roofing", href: "/specialty-roofing" },
      { label: "Gutters & Maintenance", href: "/gutters-maintenance" },
    ],
  },
  { label: "Blog", href: "/blog-unclogme" },
  { label: "Contact", href: "/contact-us" },
];

/* ── Footer links ─────────────────────────────── */
export type FooterLink = { label: string; href: string };

export const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services-page" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog-unclogme" },
  { label: "Contact", href: "/contact-us" },
];

export const servicesLinks: FooterLink[] = [
  { label: "Roof Repair", href: "/roof-repair" },
  { label: "Full Roof Replacement", href: "/roof-replacement" },
  { label: "Flat Roof Services", href: "/flat-roof-services" },
  { label: "Specialty Roofing", href: "/specialty-roofing" },
  { label: "Gutters & Maintenance", href: "/gutters-maintenance" },
];
