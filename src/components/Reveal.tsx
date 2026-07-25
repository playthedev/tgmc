"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: "div" | "li";
  y?: number;
  /** "mask" wipes the block in from below its own edge; "fade" just lifts it. */
  variant?: "fade" | "mask";
};

const EASE = [0.16, 1, 0.3, 1] as const;

const maskVariants: Variants = {
  hidden: { y: "100%", opacity: 0 },
  show: (delay: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: EASE, delay },
  }),
};

export default function Reveal({
  children,
  className = "",
  delayMs = 0,
  as = "div",
  y = 18,
  variant = "fade",
}: RevealProps) {
  const Component = as === "li" ? motion.li : motion.div;

  if (variant === "mask") {
    return (
      // The viewport trigger MUST sit on the clipping wrapper, not on the inner
      // element. The inner one starts at translateY(100%), which puts it fully
      // outside this box — and IntersectionObserver intersects a target against
      // its ancestors' clip rects, so an observer on the child would report 0%
      // forever and never fire. Observing the wrapper (always in flow, never
      // clipped) and driving the child by variant avoids that deadlock.
      <Component
        className={`overflow-hidden ${className}`}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          data-reveal=""
          variants={maskVariants}
          custom={delayMs / 1000}
        >
          {children}
        </motion.div>
      </Component>
    );
  }

  return (
    <Component
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: EASE, delay: delayMs / 1000 }}
    >
      {children}
    </Component>
  );
}
