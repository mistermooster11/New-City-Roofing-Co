import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "Specialty Roofing San Francisco — Tile, Slate, Metal & Wood Shingles",
  description:
    "Specialty roofing repair and replacement in San Francisco. We work on clay tile, slate, metal roofs, and wood shingles — licensed and insured. Free estimate. Call (628) 300-3022.",
};

export default function SpecialtyRoofingPage() {
  return (
    <>
      <PageHeroSection
        title="Specialty Roofing"
        subtitle="Expert repair and replacement for clay tile, slate, metal, and wood shingle roofing systems across San Francisco and the Bay Area."
        backgroundImage="/images/modern-home-slate-roof-mountain-valley.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Specialty Roofing" },
        ]}
      />
      <ServiceDetailSection
        activeService="Specialty Roofing"
        sidebarImage="/images/modern-metal-roof-dormers-wooden-accents.jpg"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Specialty Roofing Repair in San Francisco"
        intro={[
          "San Francisco's housing stock includes some of the most architecturally diverse roofing in the country — clay tile, slate, metal standing seam, and wood shingle roofs that require material-specific expertise to repair correctly. New City Roofing Co works on all specialty roofing systems.",
          "Whether you have a cracked tile on a Mission-style home, a delaminating slate roof in Pacific Heights, or corroded seams on a metal roof, our team knows how to repair these systems without causing additional damage to surrounding materials.",
        ]}
        whatWeDo={[
          "Clay tile replacement, re-pointing, and underlayment repair",
          "Slate tile replacement, flashing repair, and delamination assessment",
          "Metal roof seam repair, rust treatment, coating renewal, and screw replacement",
          "Wood shingle rot repair, resealing, and split repair",
          "Impact and debris damage restoration on all specialty materials",
          "Snow guard installation on slate and metal systems",
          "Structural inspection to verify roof supports handle material load",
        ]}
        whyChooseUs={[
          "Material-specific expertise — we know how each system behaves",
          "Correct repair techniques that protect surrounding materials",
          "Sourcing of matching replacement materials wherever possible",
          "Licensed and insured for all specialty roofing work",
          "Free inspection and written estimate before work begins",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
