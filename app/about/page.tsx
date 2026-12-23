import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageBanner from "@/components/page-banner";
import Reveal from "@/components/reveal";
import ServiceCards from "@/components/service-cards";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Ghadfan Modern Trad. Projects Asstd., an industrial project support company based in Sohar, Oman."
};

const approach = [
  "Understand project scope and site requirements",
  "Coordinate the relevant fabrication or support work",
  "Carry out work with care and attention to quality",
  "Communicate clearly throughout the engagement"
];

export default function AboutPage() {
  return (
    <main>
      <PageBanner
        eyebrow="About Ghadfan Modern"
        title="Industrial project support, grounded in practical experience."
        description="A Sohar-based company focused on prefabricated steel structures, pipeline fabrication and refinery support works."
      />

      <section className="section about-page-overview">
        <div className="container about-grid">
          <Reveal className="about-visual">
            <div className="about-image-wrap">
              <Image
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85"
                alt="Engineer reviewing industrial equipment"
                fill
                sizes="(max-width: 760px) 100vw, 48vw"
                className="cover-image"
              />
            </div>
            <div className="visual-outline" />
          </Reveal>
          <Reveal className="about-copy" delay={0.08}>
            <span className="eyebrow"><span /> Company Overview</span>
            <h2 className="section-title">GHADFAN MODERN TRAD. PROJECTS ASSTD.</h2>
            <p className="body-copy">
              Based in Sohar, Sultanate of Oman, Ghadfan Modern supports projects serving
              oil refineries and industrial units. The company specializes in the
              manufacture of prefabricated steel structures and pipeline systems.
            </p>
            <p className="body-copy">
              Its service scope also includes pipeline fabrication and installation,
              refinery support works and industrial-unit solutions.
            </p>
            <ul className="check-list">
              <li><span><Check size={13} /></span> Prefabricated steel structures</li>
              <li><span><Check size={13} /></span> Pipeline fabrication and installation</li>
              <li><span><Check size={13} /></span> Oil refinery and industrial support</li>
            </ul>
            <Link className="text-link" href="/contact">Discuss a Project <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="services-section about-specialties">
        <div className="container">
          <Reveal className="section-topline">
            <div>
              <span className="eyebrow"><span /> Areas of Specialization</span>
              <h2 className="section-title">Capabilities for industrial environments.</h2>
            </div>
          </Reveal>
          <ServiceCards linked={false} />
        </div>
      </section>

      <section className="section approach-section">
        <div className="container approach-grid">
          <Reveal>
            <span className="eyebrow"><span /> How We Work</span>
            <h2 className="section-title">A clear, practical working approach.</h2>
            <p className="body-copy">
              Each engagement begins with understanding the project requirements and
              coordinating the relevant work scope. The focus is on careful execution,
              clear communication and work aligned with the needs of the site.
            </p>
          </Reveal>
          <Reveal className="approach-list" delay={0.08}>
            {approach.map((item, index) => (
              <div className="approach-item" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
