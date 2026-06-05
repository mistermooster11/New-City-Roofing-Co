import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ContactSection from "@/components/custom/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Roof Estimate | San Francisco",
  description:
    "Contact New City Roofing Co for fast roof repair and replacement in San Francisco. Same-day and next-day service available — call (628) 300-3022 or fill out our quick quote form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeroSection
        title="Contact Us"
        subtitle="Same-day and next-day service available. Call (628) 300-3022 or fill out the form for a free roof inspection and estimate."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <ContactSection />
      <div className="contact-map">
        {/* Maps embed centered on 2825 Mariposa St, San Francisco, CA 94110 */}
        <iframe
          title="New City Roofing Co — San Francisco"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4134!3d37.7578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f7e24a8b8b8b8%3A0x0!2s2825+Mariposa+St%2C+San+Francisco%2C+CA+94110!5e0!3m2!1sen!2sus!4v1"
          width="100%"
          height="450"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );
}
