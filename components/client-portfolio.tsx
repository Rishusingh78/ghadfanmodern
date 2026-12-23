"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/reveal";

const clientsWithLogos = [
  { name: "Arabian Industries", logo: "/images/clients/arabian-industries-logo.png" },
  { name: "Orbital International LLC", logo: "/images/clients/orbital-international-logo.svg" }
];

const otherClients = [
  "Jindal Steel Sohar LLC",
  "Sohar Steel LLC",
  "Jindal Steel Moon LLC",
  "Basheer Gulf"
];

const clientCardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

export function ClientLogoCard({ name, logo }: { name: string; logo: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      className="client-card"
      variants={clientCardVariants}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="client-logo-box">
        <Image
          src={logo}
          alt={`${name} official logo`}
          fill
          sizes="(max-width: 760px) 80vw, 35vw"
          unoptimized
        />
      </div>
      <strong>{name}</strong>
    </motion.li>
  );
}

export default function ClientPortfolio({ compact = false }: { compact?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`client-portfolio ${compact ? "client-portfolio-compact" : ""}`}>
      <motion.ul
        className="client-grid"
        aria-label="Clients with verified official logos"
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
      >
        {clientsWithLogos.map(({ name, logo }) => (
          <ClientLogoCard key={name} name={name} logo={logo} />
        ))}
      </motion.ul>

      {!compact && (
        <div className="client-other">
          <h3 id="other-clients-title">Additional Industry Partners</h3>
          <ul aria-labelledby="other-clients-title">
            {otherClients.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      )}

      {compact && (
        <Reveal className="client-preview-link">
          <Link className="button button-outline-dark" href="/clients">
            View All Clients <ArrowRight size={16} />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
