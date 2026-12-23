import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/page-banner";
import Reveal from "@/components/reveal";
import ServiceCards from "@/components/service-cards";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Ghadfan Modern's industrial services: prefabricated steel structures, pipeline fabrication and installation, refinery support works and industrial-unit solutions."
};

export default function ServicesPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Our Services"
        title="Industrial services shaped around project requirements."
        description="Focused support for prefabricated steel structures, pipeline systems, refinery work and industrial units."
      />
      <section className="services-section services-page-section">
        <div className="container">
          <Reveal className="section-topline">
            <div>
              <span className="eyebrow"><span /> Service Areas</span>
              <h2 className="section-title">Practical capabilities for industrial projects.</h2>
              <p className="section-intro">
                Discuss your scope with our team to identify the relevant service support.
              </p>
            </div>
          </Reveal>
          <ServiceCards linked={false} />
        </div>
      </section>
      <section className="contact-cta">
        <div className="container contact-cta-inner">
          <Reveal>
            <span className="eyebrow"><span /> Project Enquiries</span>
            <h2>Need support for an upcoming work scope?</h2>
            <p>Contact our Sohar team to discuss your industrial project requirements.</p>
          </Reveal>
          <Link className="button button-gold" href="/contact">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
