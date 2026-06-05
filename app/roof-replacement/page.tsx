import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "Full Roof Replacement San Francisco — New City Roofing Co",
  description:
    "Complete roof replacement for San Francisco homes and buildings. New City Roofing Co handles the full tear-off and install — free estimate, licensed and insured. Call (628) 300-3022.",
};

export default function RoofReplacementPage() {
  return (
    <>
      <PageHeroSection
        title="Full Roof Replacement"
        subtitle="Complete roof replacement for San Francisco homes and buildings. Free estimate, professional installation, licensed and insured."
        backgroundImage="/images/roofing-crew-aerial-safety-harness-installation.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Full Roof Replacement" },
        ]}
      />
      <ServiceDetailSection
        activeService="Full Roof Replacement"
        sidebarImage="/images/roofing-crew-installing-shingles-aerial-view.jpg"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Full Roof Replacement in San Francisco"
        intro={[
          "When a roof is past the point where repair makes sense — due to age, widespread damage, or repeated failures — full replacement is the right call. New City Roofing Co handles the complete tear-off and installation for residential and commercial properties across San Francisco and the Bay Area.",
          "We provide a free on-site inspection and detailed written estimate before any work begins. Our team handles everything from decking inspection to final cleanup, using quality materials with manufacturer warranties.",
        ]}
        whatWeDo={[
          "Full tear-off of existing roofing material",
          "Decking inspection and replacement where needed",
          "Installation of new roofing system — composite shingle, metal, tile, or flat membrane",
          "Re-roofing (overlay) when existing deck condition allows",
          "New flashing, ridge cap, and ventilation",
          "Thermal insulation improvement for energy efficiency",
          "Complete debris removal and site cleanup",
        ]}
        whyChooseUs={[
          "Free on-site inspection and written estimate before work begins",
          "Licensed and insured — all work documented for your records",
          "We work on all roof types and materials",
          "Quality materials with manufacturer warranties",
          "Honest assessment — we'll tell you if a repair will do the job",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
