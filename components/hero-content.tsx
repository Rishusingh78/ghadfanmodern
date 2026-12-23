"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  HardHat,
  Workflow
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedHeading from "@/components/animated-heading";

const itemVariants = (delay = 0) => ({
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
});

export default function HeroContent() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-copy"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
    >
      <motion.div className="hero-kicker" variants={itemVariants()}>
        <span className="kicker-line" />
        Industrial project support in Oman
      </motion.div>
      <AnimatedHeading
        segments={[
          { text: "Industrial Solutions Built on" },
          { text: "Strength & Reliability", highlight: true }
        ]}
      />
      <motion.p className="hero-description" variants={itemVariants(0.26)}>
        Ghadfan Modern supports industrial projects with prefabricated steel structures,
        pipeline fabrication and refinery support services.
      </motion.p>
      <motion.div className="hero-actions" variants={itemVariants(0.4)}>
        <Link className="button button-blue" href="/services">
          Explore Our Services <ArrowRight size={17} />
        </Link>
        <Link className="button button-outline" href="/contact">
          Contact Us <ArrowUpRight size={16} />
        </Link>
      </motion.div>
      <motion.div className="trust-row" variants={itemVariants(0.52)}>
        <span><HardHat size={19} /> Industrial focus</span>
        <i />
        <span><Check size={18} /> Quality-conscious</span>
        <i />
        <span><Workflow size={19} /> Project support</span>
      </motion.div>
    </motion.div>
  );
}
