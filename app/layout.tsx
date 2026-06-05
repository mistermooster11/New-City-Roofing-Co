import type { Metadata } from "next";
import "./globals.css";
import "@/styles/common.css";
import Header from "@/components/custom/header/Header";
import Footer from "@/components/custom/footer/Footer";
import PageTransition from "@/components/custom/page-transition/PageTransition";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "New City Roofing Co — Roof Repair & Replacement | San Francisco",
    template: "%s | New City Roofing Co",
  },
  description:
    "Licensed & insured roofing for San Francisco and the Bay Area. Roof repair, replacement, flat roofs, specialty roofing, and gutters — same-day and next-day service. Call (628) 300-3022.",
  alternates: {
    canonical: "https://[TODO: production-domain]",
  },
  openGraph: {
    type: "website",
    siteName: "New City Roofing Co",
    title: "New City Roofing Co — Roof Repair & Replacement | San Francisco",
    description:
      "Licensed & insured roofing for San Francisco and the Bay Area. Roof repair, replacement, flat roofs, specialty roofing, and gutters — same-day and next-day service.",
    images: [
      {
        url: "/og-image.jpg", // TODO: Add 1200x630 OG image for social sharing
        width: 1200,
        height: 630,
        alt: "New City Roofing Co",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "name": "New City Roofing Co",
  "telephone": "+16283003022",
  "url": "https://[TODO: production-domain]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2825 Mariposa St",
    "addressLocality": "San Francisco",
    "addressRegion": "CA",
    "postalCode": "94110",
    "addressCountry": "US"
  },
  "areaServed": [
    { "@type": "City", "name": "San Francisco" },
    { "@type": "City", "name": "Oakland" },
    { "@type": "City", "name": "Berkeley" },
    { "@type": "County", "name": "Marin County" },
    { "@type": "County", "name": "San Mateo County" }
  ],
  "openingHours": "[TODO: confirm business hours with client]",
  "priceRange": "$$",
  "foundingDate": "2021"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <PageTransition />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
