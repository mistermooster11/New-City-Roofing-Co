"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";

export default function FleetSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.from(".fleet-section__text", {
          x: -50, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
        });
        gsap.from(".fleet-section__img", {
          scale: 0.92, opacity: 0, duration: 0.7, ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        });
      });
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section className="fleet-section" ref={sectionRef}>
      <div className="fleet-section__container">
        {/* LEFT — text */}
        <div className="fleet-section__text">
          <div className="fleet-section__eyebrow">Our Equipment</div>
          <h2 className="fleet-section__heading">
            Fully Equipped for Every Roofing Job
          </h2>
          <p className="fleet-section__intro">
            Our service vehicles are stocked with professional-grade roofing materials and
            tools to handle repairs, replacements, and emergency calls across San Francisco
            and the Bay Area. From storm damage patches to full tear-offs, we arrive
            prepared to get the job done right — without extra trips or delays.
          </p>
        </div>

        {/* RIGHT — 3 images stacked */}
        <div className="fleet-section__images">
          <Image
            src="/images/roofer-installing-metal-roofing-panels-closeup.jpg"
            alt="New City Roofing Co roofer installing metal roofing panels"
            width={1024}
            height={909}
            className="fleet-section__img"
          />
          <Image
            src="/images/roofers-installing-shingles-teamwork.jpg"
            alt="New City Roofing Co team working on a shingle installation"
            width={1024}
            height={683}
            className="fleet-section__img"
          />
          <Image
            src="/images/chimney-inspection-repair-rooftop-worker.jpg"
            alt="New City Roofing Co roofer inspecting a chimney"
            width={1024}
            height={541}
            className="fleet-section__img"
          />
        </div>
      </div>
    </section>
  );
}
