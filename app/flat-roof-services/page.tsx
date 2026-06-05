import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "Flat Roof Repair & Waterproofing San Francisco — New City Roofing Co",
  description:
    "Flat roof repair, waterproofing, and membrane replacement for San Francisco homes and commercial buildings. Licensed and insured. Free estimate. Call (628) 300-3022.",
};

export default function FlatRoofServicesPage() {
  return (
    <>
      <PageHeroSection
        title="Flat Roof Services"
        subtitle="Flat roof repair, waterproofing, and membrane replacement for residential and commercial properties across San Francisco."
        backgroundImage="/images/worker-pressure-washing-roof-tiles.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Flat Roof Services" },
        ]}
      />
      <ServiceDetailSection
        activeService="Flat Roof Services"
        sidebarImage="/images/worker-applying-roof-coating-roller.jpg"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Flat Roof Repair & Waterproofing in San Francisco"
        intro={[
          "Flat roofs on San Francisco homes, commercial buildings, and additions require a different approach than pitched shingle roofs. Pooling water, membrane punctures, and failed seams are the most common problems — and they need to be addressed before they cause interior water damage.",
          "New City Roofing Co repairs and replaces flat roofing systems throughout San Francisco. We work on TPO, EPDM, modified bitumen, and built-up membrane systems, and provide full waterproofing treatments to prevent future water infiltration.",
        ]}
        whatWeDo={[
          "Flat roof leak detection and repair",
          "Membrane patch repair for TPO, EPDM, and modified bitumen systems",
          "Pooling water and drainage issue repair",
          "Full membrane replacement",
          "Waterproofing application for enhanced moisture protection",
          "Seam sealing and edge detail repair",
          "Ventilation improvement to reduce heat and moisture buildup",
        ]}
        whyChooseUs={[
          "Experienced with all common flat roofing membrane systems",
          "Same-day and next-day emergency repair available",
          "Licensed and insured — compliant work for residential and commercial",
          "Free inspection and written estimate before work begins",
          "Waterproofing solutions that address the cause — not just the symptom",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
