"use client";

import { motion, useReducedMotion } from "framer-motion";

type AnimatedHeadingProps = {
  segments: { text: string; highlight?: boolean }[];
};

const headingVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.08 }
  }
};

const wordVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function AnimatedHeading({ segments }: AnimatedHeadingProps) {
  const reduceMotion = useReducedMotion();
  const accessibleText = segments.map(({ text }) => text).join(" ");

  return (
    <motion.h1
      id="home-title"
      aria-label={accessibleText}
      className="hero-heading"
      tabIndex={-1}
      variants={headingVariants}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
    >
      {segments.map(({ text, highlight }, segmentIndex) => (
        <span
          className={highlight ? "hero-heading-highlight" : undefined}
          key={`${segmentIndex}-${text}`}
          aria-hidden="true"
        >
          {text.split(/\s+/).filter(Boolean).map((word, wordIndex, words) => (
            <motion.span
              className="hero-heading-word"
              key={`${wordIndex}-${word}`}
              variants={wordVariants}
            >
              {word}{wordIndex < words.length - 1 ? " " : ""}
            </motion.span>
          ))}
          {segmentIndex < segments.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.h1>
  );
}
