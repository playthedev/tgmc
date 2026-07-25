"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

/**
 * Odometer, not a count-up. Each digit is a masked column of 0–9 that rolls to
 * its final position, staggered left to right — so the number settles the way a
 * mechanical meter does instead of ticking through arbitrary intermediates.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

type StatCounterProps = {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
  index?: number;
};

function Digit({
  digit,
  play,
  delay,
}: {
  digit: number;
  play: boolean;
  delay: number;
}) {
  return (
    <span className="relative inline-block h-[1.05em] w-[1ch] overflow-hidden align-bottom">
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        initial={{ y: "0%" }}
        animate={play ? { y: `-${digit * 10}%` } : { y: "0%" }}
        transition={{ duration: 1.5, ease: EASE, delay }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1.05em] leading-[1.05em]">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default function StatCounter({
  value,
  suffix = "",
  label,
  decimals = 0,
  index = 0,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  const formatted = value.toFixed(decimals);
  const chars = formatted.split("");

  return (
    <div ref={ref} className="group">
      <div
        className="tnum font-mono text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-none text-ink"
        aria-label={`${formatted}${suffix} ${label}`}
      >
        <span aria-hidden="true">
          {chars.map((char, i) =>
            /\d/.test(char) ? (
              <Digit
                key={i}
                digit={Number(char)}
                play={inView}
                delay={index * 0.08 + i * 0.11}
              />
            ) : (
              // Same box as a digit, so "." and "," sit on the same baseline.
              <span
                key={i}
                className="inline-block h-[1.05em] align-bottom leading-[1.05em]"
              >
                {char}
              </span>
            )
          )}
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              ease: EASE,
              delay: index * 0.08 + chars.length * 0.11 + 0.5,
            }}
            className="inline-block h-[1.05em] align-bottom leading-[1.05em] text-accent"
          >
            {suffix}
          </motion.span>
        </span>
      </div>

      <div className="mt-4 h-px w-full origin-left bg-rule">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.1, ease: EASE, delay: index * 0.08 + 0.35 }}
          className="h-px w-full origin-left bg-rule-strong"
        />
      </div>

      <p className="mt-3 text-sm leading-snug text-grey">{label}</p>
    </div>
  );
}
