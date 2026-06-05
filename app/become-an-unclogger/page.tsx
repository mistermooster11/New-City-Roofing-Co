import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import BecomeSection from "@/components/custom/become/BecomeSection";
import NeedServicesSection from "@/components/custom/need-services/NeedServicesSection";

export const metadata: Metadata = {
  title: "Join Our Team — Roofing Careers | New City Roofing Co",
  description:
    "Join New City Roofing Co's growing team of roofing professionals in San Francisco and the Bay Area. Competitive pay, consistent work, and a professional team.",
};

export default function BecomeAnUncloggerPage() {
  return (
    <>
      <PageHeroSection
        title="Join Our Team"
        subtitle="New City Roofing Co is growing our team of roofing professionals across San Francisco and the Bay Area."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Become an Unclogger" },
        ]}
      />
      <BecomeSection />
      <NeedServicesSection />
    </>
  );
}
