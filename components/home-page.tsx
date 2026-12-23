import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  HardHat,
  ShieldCheck,
  Workflow
} from "lucide-react";
import ClientPortfolio from "@/components/client-portfolio";
import HeroContent from "@/components/hero-content";
import Reveal from "@/components/reveal";
import ServiceCards from "@/components/service-cards";
import WelcomePopup from "@/components/welcome-popup";

const reasons = [
  {
    title: "Industrial Focus",
    description: "Work scopes centered on refinery, pipeline and industrial-unit requirements.",
    icon: HardHat
  },
  {
    title: "Quality-Conscious Work",
    description: "Careful attention to quality through the planning and execution of each work scope.",
    icon: ShieldCheck
  },
  {
    title: "Project Reliability",
    description: "Responsive coordination and practical support throughout project requirements.",
    icon: Workflow
  },
  {
    title: "Practical Solutions",
    description: "Industrial services aligned with the needs and conditions of each project.",
    icon: ClipboardCheck
  }
];

export default function HomePage() {
  return (
    <main>
      <WelcomePopup />
      <section className="hero" id="home">
        <div className="hero-photo">
          <Image
            src="/images/refinery-home-hero.png"
            alt="Refinery towers and pipework at sunset"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 58vw"
            className="cover-image"
          />
        </div>
        <div className="hero-image-overlay" />
        <div className="hero-content container">
          <HeroContent />
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="intro-strip" aria-label="Company location and focus">
        <div className="container intro-strip-inner">
          <span>GHADFAN MODERN TRAD. PROJECTS ASSTD.</span>
          <div><i className="strip-dot" /> Sohar, Sultanate of Oman</div>
          <div><i className="strip-dot" /> Industrial fabrication &amp; project support</div>
        </div>
      </section>

      <section className="section home-intro">
        <div className="container about-grid">
          <Reveal className="about-visual">
            <div className="about-image-wrap">
              <Image
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85"
                alt="Industrial engineer reviewing equipment"
                fill
                sizes="(max-width: 760px) 100vw, 48vw"
                className="cover-image"
              />
            </div>
            <div className="image-caption">
              <span className="caption-icon"><HardHat size={22} /></span>
              <span><strong>Focused industrial capabilities</strong><small>Based in Sohar, Oman</small></span>
              <ArrowUpRight size={17} />
            </div>
            <div className="visual-outline" />
          </Reveal>
          <Reveal className="about-copy" delay={0.08}>
            <span className="eyebrow"><span /> About Ghadfan Modern</span>
            <h2 className="section-title">Practical support for industrial projects.</h2>
            <p className="body-copy">
              GHADFAN MODERN TRAD. PROJECTS ASSTD. is based in Sohar, Sultanate of Oman,
              and supports oil refinery and industrial-unit requirements.
            </p>
            <p className="body-copy">
              Our work focuses on prefabricated steel structures, pipeline fabrication and
              installation, and related refinery support works.
            </p>
            <Link className="text-link" href="/about">
              Discover Our Company <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="services-section home-services">
        <div className="container">
          <Reveal className="section-topline">
            <div>
              <span className="eyebrow"><span /> What We Do</span>
              <h2 className="section-title">Industrial services for project requirements.</h2>
            </div>
            <Link className="text-link" href="/services">All Services <ArrowRight size={16} /></Link>
          </Reveal>
          <ServiceCards />
        </div>
      </section>

      <section className="principles-section">
        <div className="container">
          <Reveal className="principles-heading">
            <div>
              <span className="eyebrow"><span /> Why Work With Us</span>
              <h2 className="section-title">A considered approach to every project.</h2>
            </div>
            <p>Focused on clear coordination, careful execution and practical industrial support.</p>
          </Reveal>
          <div className="principles-grid">
            {reasons.map(({ title, description, icon: Icon }, index) => (
              <Reveal className="principle-card" key={title} delay={index * 0.05}>
                <span className="principle-icon"><Icon size={22} strokeWidth={1.7} /></span>
                <span className="principle-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="client-section home-clients">
        <div className="container">
          <Reveal className="client-copy">
            <span className="eyebrow"><span /> Client Portfolio</span>
            <h2>Trusted Industry Relationships</h2>
            <p>Building professional relationships through industrial solutions.</p>
          </Reveal>
          <ClientPortfolio compact />
        </div>
      </section>

      <section className="contact-cta">
        <div className="container contact-cta-inner">
          <Reveal>
            <span className="eyebrow"><span /> Start a Conversation</span>
            <h2>Have an Industrial Project in Mind?</h2>
            <p>Contact our team in Sohar to discuss your project requirements.</p>
          </Reveal>
          <Link className="button button-gold" href="/contact">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
