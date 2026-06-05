export type PricingCard = {
  price: number;
  note: string;
  title: string;
  features: string[];
  description: string;
  highlight?: boolean;
};

// TODO: Confirm actual service pricing with client before launch.
// New City Roofing Co does not advertise prices on their site — these are illustrative estimates.
// If client prefers quote-only (no public pricing), remove PricingSection from app/page.tsx
// and app/services-page/page.tsx.
export const pricingCards: PricingCard[] = [
  {
    price: 0,
    note: "No obligation — free of charge",
    title: "Roof Inspection",
    features: [
      "Full roof condition assessment",
      "Damage documentation with photos",
      "Written repair or replacement recommendation",
      "No pressure to proceed",
    ],
    description:
      "We inspect the full roof — not just the visible problem area — and give you an honest written report before any work begins.",
  },
  {
    price: 350,
    note: "Starting price — final quote at inspection",
    title: "Leak Repair",
    features: [
      "Leak source identification",
      "Flashing repair or replacement",
      "Shingle or membrane patch",
      "Sealant and waterproofing",
    ],
    description:
      "Most residential leak repairs are completed in a single visit. We locate the source — not just the symptom — and seal it properly.",
    highlight: true,
  },
  {
    price: 0,
    note: "Free — written estimate provided",
    title: "Roof Replacement Quote",
    features: [
      "On-site measurement and assessment",
      "Material options and recommendations",
      "Full written quote with line-item breakdown",
      "No hidden fees",
    ],
    description:
      "Every roof replacement starts with a free on-site estimate. We measure, assess the decking, and give you a clear quote for the complete job.",
  },
  {
    price: 199,
    note: "Starting price — varies by footage",
    title: "Gutter Service",
    features: [
      "Full gutter cleaning and flush",
      "Downspout clearing",
      "Gutter reattachment if needed",
      "Debris hauled away",
    ],
    description:
      "Blocked gutters cause water damage to fascia, soffits, and foundations. We clean, flush, and inspect your gutters in a single visit.",
  },
];
