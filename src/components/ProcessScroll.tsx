"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import Spotlight from "@/components/Spotlight";

const EASE = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    title: "We test your water first",
    body: "Hardness, TDS and turbidity are measured at your own inlet before anything is quoted. Every number that follows — resin volume, membrane count, media grade — comes off that test, not off a price list.",
    meta: "On site · same visit",
  },
  {
    title: "The system is sized to the reading",
    body: "Undersizing is the single most common reason a softener disappoints. We size against your measured hardness and your peak simultaneous demand, and we say so when a smaller unit will do.",
    meta: "Sizing calculation",
  },
  {
    title: "Our own team installs it",
    body: "Sequence matters: sediment first, then softening, then drinking-water treatment. The people who sized it are the people who fit it — not a plumber meeting your building for the first time that morning.",
    meta: "Supply & installation",
  },
  {
    title: "Service is scheduled, not reactive",
    body: "Regeneration settings, media condition and pump pressure get checked on a cycle. When something does fail, we work to a 24-hour response window across Bengaluru.",
    meta: "24-hour response",
  },
];

export default function ProcessScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const railScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <section className="dark-section grain grain-invert relative">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Spotlight />
      </div>

      <div className="container-grid relative z-10 py-20 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Sticky rail */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <p className="label-mono text-grey">03 / How we work</p>

              <h2 className="display-md mt-5 max-w-sm text-paper">
                Four steps, in this order,{" "}
                <span className="serif-em text-aqua-light">every time.</span>
              </h2>

              <div className="mt-10 hidden items-end gap-5 md:flex">
                <div className="relative h-14 w-24 overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="tnum absolute inset-0 font-mono text-6xl leading-none text-accent"
                    >
                      0{active + 1}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="label-mono pb-2 text-grey">
                  / 0{steps.length}
                </span>
              </div>

              {/* Progress rail */}
              <div className="mt-8 hidden h-px w-full bg-rule md:block">
                <motion.div
                  style={{ scaleX: railScale, transformOrigin: "left" }}
                  className="h-px w-full bg-accent"
                />
              </div>
            </div>
          </div>

          {/* Steps */}
          <div ref={containerRef} className="md:col-span-7 md:col-start-6">
            <ol>
              {steps.map((step, i) => (
                <motion.li
                  key={step.title}
                  onViewportEnter={() => setActive(i)}
                  viewport={{ amount: 0.6, margin: "-25% 0px -35% 0px" }}
                  className="border-b border-rule py-10 first:pt-0 last:border-b-0 md:py-16"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    {/* Dimming the inactive steps is a separate, CSS-driven
                        concern so it can't fight the entry animation. */}
                    <div
                      className="transition-opacity duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
                      style={{ opacity: active === i ? 1 : 0.4 }}
                    >
                    <div className="flex items-baseline gap-4">
                      <span className="tnum label-mono text-accent md:hidden">
                        0{i + 1}
                      </span>
                      <span className="label-mono text-grey">{step.meta}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-paper md:text-[2rem]">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-grey md:text-lg">
                      {step.body}
                    </p>
                    </div>
                  </motion.div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
