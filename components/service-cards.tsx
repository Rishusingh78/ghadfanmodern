import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Factory, HardHat, Workflow, Wrench } from "lucide-react";
import Reveal from "@/components/reveal";

export const services = [
  {
    title: "Prefabricated Steel Structures",
    description: "Manufacture and prefabrication of steel structures for industrial project requirements.",
    image: "photo-1504307651254-35680f356dfd",
    icon: Factory
  },
  {
    title: "Pipeline Fabrication & Installation",
    description: "Pipeline fabrication and installation support for refinery and industrial environments.",
    image: "photo-1516937941344-00b4e0337589",
    icon: Workflow
  },
  {
    title: "Oil Refinery Support Works",
    description: "Practical support works aligned with refinery project scopes and site requirements.",
    image: "/images/refinery-home-hero.png",
    icon: Wrench
  },
  {
    title: "Industrial Unit Solutions",
    description: "Industrial unit project support shaped around the requirements of each work scope.",
    image: "photo-1581091226825-a6a2a5aee158",
    icon: HardHat
  }
];

export default function ServiceCards({ linked = true }: { linked?: boolean }) {
  return (
    <div className="services-grid">
      {services.map(({ title, description, image, icon: Icon }, index) => (
        <Reveal key={title} className="service-card-wrap" delay={index * 0.06}>
          <article className="service-card">
            <div className="service-image">
              <Image
                src={image.startsWith("/") ? image : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=80`}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"
                className="cover-image"
              />
              <span className="service-tag">Industrial Services</span>
            </div>
            <div className="service-info">
              <span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              {linked && (
                <Link className="learn-link" href="/services">
                  Explore service <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
