"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const revealVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 }
};

export function AnimatedSection({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <motion.div
      className={`animated-section${hasEntered ? " is-visible" : ""} ${className}`.trim()}
      variants={revealVariants}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        delay,
        duration: reduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1]
      }}
      onViewportEnter={() => setHasEntered(true)}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedSection;
