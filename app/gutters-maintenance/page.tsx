import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "Gutters & Roof Maintenance San Francisco — New City Roofing Co",
  description:
    "Gutter cleaning, repair, moss removal, chimney sealing, and roof maintenance for San Francisco homes and buildings. Licensed and insured. Free estimate. Call (628) 300-3022.",
};

export default function GuttersMaintenancePage() {
  return (
    <>
      <PageHeroSection
        title="Gutters & Maintenance"
        subtitle="Gutter cleaning, repair, moss removal, chimney sealing, and roof cleaning for San Francisco residential and commercial properties."
        backgroundImage="/images/worker-cleaning-gutters-autumn-leaves.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Gutters & Maintenance" },
        ]}
      />
      <ServiceDetailSection
        activeService="Gutters & Maintenance"
        sidebarImage="/images/autumn-leaves-collecting-roof-gutter.jpg"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Gutter Cleaning & Roof Maintenance in San Francisco"
        intro={[
          "Preventive maintenance is the most cost-effective way to extend the life of any roof. Blocked gutters cause water to back up under shingles and damage fascia boards. Moss and algae accelerate shingle degradation. Blocked chimney seals let water into the structure. New City Roofing Co handles all of these.",
          "We service gutters, clean roofs, remove organic growth, seal chimneys, and address ventilation issues throughout San Francisco and the Bay Area — so small problems don't become expensive failures.",
        ]}
        whatWeDo={[
          "Gutter cleaning, flush, and downspout clearing",
          "Gutter reattachment and repair",
          "Roof cleaning — removing debris, environmental pollutants, and buildup",
          "Moss and algae removal and treatment",
          "Chimney sealing and repair",
          "Energy efficiency upgrades — insulation and ventilation improvement",
          "Animal damage repair and entry point sealing",
        ]}
        whyChooseUs={[
          "Preventive maintenance that avoids larger repair bills down the road",
          "Same-day and next-day service across San Francisco",
          "Licensed and insured for all residential and commercial maintenance",
          "Free inspection and written estimate before work begins",
          "We handle the complete scope — gutters, roof surface, chimney, and ventilation",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
