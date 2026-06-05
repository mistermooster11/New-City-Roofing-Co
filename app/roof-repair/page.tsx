import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "Roof Repair San Francisco — Storm Damage, Leaks & Shingles",
  description:
    "Fast roof repair in San Francisco. New City Roofing Co fixes storm damage, leaks, shingles, flashing, hail damage, and structural issues — same-day and next-day service. Call (628) 300-3022.",
};

export default function RoofRepairPage() {
  return (
    <>
      <PageHeroSection
        title="Roof Repair"
        subtitle="Same-day and next-day roof repair throughout San Francisco and the Bay Area. Storm damage, leaks, shingles, flashing — we fix it right."
        backgroundImage="/images/roofer-installing-shingles-aerial-view.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Roof Repair" },
        ]}
      />
      <ServiceDetailSection
        activeService="Roof Repair"
        sidebarImage="/images/roofer-inspecting-asphalt-shingles-closeup.jpg"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Roof Repair Services in San Francisco"
        intro={[
          "A damaged roof left unrepaired becomes an expensive problem fast. New City Roofing Co provides same-day and next-day repair service throughout San Francisco and the Bay Area — from emergency leak patches after a storm to comprehensive shingle replacement and flashing repair.",
          "We assess the full roof before recommending any repair, so you're not paying to fix a symptom while the real problem stays hidden. Every repair comes with a written quote before work begins.",
        ]}
        whatWeDo={[
          "Storm damage repair — shingles, flashing, structural reinforcement",
          "Leak detection and repair at the source",
          "Emergency hail damage repair",
          "Shingle replacement — composite, wood, and specialty materials",
          "Flashing repair around chimneys, vents, and skylights",
          "Ridge cap repair and soffit and fascia restoration",
          "Wind lift reinforcement and granule loss replacement",
          "Skylight sealing and repair",
          "Ice dam removal",
          "Moss, algae, and animal damage repair",
        ]}
        whyChooseUs={[
          "Same-day and next-day service across San Francisco",
          "Licensed and insured — fully compliant roofing professionals",
          "Free inspection and written estimate before any work begins",
          "We assess the full roof — not just the visible damage",
          "Honest recommendations — we don't upsell repairs into replacements",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
