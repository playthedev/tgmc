"use client";

import { createElement, Fragment } from "react";
import { motion, type Variants } from "motion/react";

type SplitTextProps = {
  text: string;
  /** Substring rendered in italic serif + vermillion, e.g. the payoff phrase. */
  accent?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  /** Play immediately (hero) rather than waiting for the viewport. */
  immediate?: boolean;
};

const container: Variants = {
  hidden: {},
  show: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
};

const word: Variants = {
  hidden: { y: "110%", rotate: 3 },
  show: {
    y: "0%",
    rotate: 0,
    transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
  },
};

function buildWords(text: string, accent?: string) {
  if (accent && text.includes(accent)) {
    const idx = text.indexOf(accent);
    const before = text.slice(0, idx).trim().split(/\s+/).filter(Boolean);
    const mid = accent.trim().split(/\s+/).filter(Boolean);
    const after = text
      .slice(idx + accent.length)
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return [...before, ...mid, ...after].map((w, i) => ({
      w,
      accented: i >= before.length && i < before.length + mid.length,
    }));
  }

  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => ({ w, accented: false }));
}

export default function SplitText({
  text,
  accent,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: SplitTextProps) {
  const words = buildWords(text, accent);

  const animationProps = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, amount: 0.35 } };

  return createElement(
    motion[as],
    {
      className,
      variants: container,
      custom: { delay, stagger },
      initial: "hidden",
      ...animationProps,
      // The masked spans are hidden from AT; this carries the readable string.
      "aria-label": text,
    },
    <span aria-hidden="true">
      {words.map(({ w, accented }, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              data-reveal=""
              variants={word}
              className={accented ? "serif-em inline-block text-accent" : "inline-block"}
            >
              {w}
            </motion.span>
          </span>
          {/* A real text node between masks, so the line can still wrap. */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
