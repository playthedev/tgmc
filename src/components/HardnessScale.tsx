"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

/**
 * Hardness scale, 0–900 mg/l as CaCO₃.
 *
 * One reference colour (aqua) for water that's within the BIS acceptable limit,
 * then a single-hue vermillion ramp above it — so severity reads by saturation
 * rather than by a rainbow. The band marks the range Bengaluru borewells
 * typically test in; it draws itself in when the section is reached.
 */

const MAX = 900;
const EASE = [0.16, 1, 0.3, 1] as const;

const bands = [
  { to: 200, label: "Within BIS limit", fill: "var(--aqua)" },
  { to: 300, label: "Above limit", fill: "color-mix(in srgb, var(--accent) 35%, var(--paper-deep))" },
  { to: 600, label: "Hard", fill: "color-mix(in srgb, var(--accent) 68%, var(--paper-deep))" },
  { to: 900, label: "Very hard", fill: "var(--accent)" },
];

const TYPICAL_FROM = 300;
const TYPICAL_TO = 800;

const pct = (v: number) => (v / MAX) * 100;

export default function HardnessScale() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [readout, setReadout] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, TYPICAL_TO, {
      duration: reduced ? 0 : 1.6,
      ease: EASE,
      onUpdate: (v) => setReadout(v),
    });
    return () => controls.stop();
  }, [inView, reduced]);

  return (
    <div ref={ref} className="w-full">
      <div className="flex flex-col gap-1 xs:flex-row xs:items-baseline xs:justify-between xs:gap-4">
        <p className="label-mono text-grey">Hardness · mg/l as CaCO₃</p>
        <p className="label-mono text-grey">BIS acceptable limit 200</p>
      </div>

      {/* Bands */}
      <div className="relative mt-3 h-11 w-full overflow-hidden bg-paper-deep md:h-14">
        {bands.map((band, i) => {
          const from = i === 0 ? 0 : bands[i - 1].to;
          return (
            <motion.div
              key={band.label}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.85, ease: EASE, delay: 0.1 + i * 0.11 }}
              style={{
                left: `${pct(from)}%`,
                width: `${pct(band.to - from)}%`,
                background: band.fill,
                transformOrigin: "left",
              }}
              className="absolute inset-y-0"
            />
          );
        })}

        {/* BIS limit rule */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.6, ease: EASE, delay: 0.75 }}
          style={{ left: `${pct(200)}%`, transformOrigin: "bottom" }}
          className="absolute inset-y-0 w-px bg-paper"
        />
      </div>

      {/* Typical-range bracket */}
      <div className="relative mt-2 h-px w-full bg-rule">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.1, ease: EASE, delay: 0.85 }}
          style={{
            left: `${pct(TYPICAL_FROM)}%`,
            width: `${pct(TYPICAL_TO - TYPICAL_FROM)}%`,
            transformOrigin: "left",
          }}
          className="absolute -top-px h-[3px] bg-ink"
        />
      </div>

      <div className="relative mt-2 h-8 xs:h-5">
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE, delay: 1.25 }}
          style={{
            left: `${pct(TYPICAL_FROM)}%`,
            maxWidth: `calc(100% - ${pct(TYPICAL_FROM)}%)`,
          }}
          className="label-mono absolute leading-snug text-ink xs:whitespace-nowrap"
        >
          Typical Bengaluru borewell — 300 to{" "}
          <span className="tnum">{Math.round(readout)}</span>
        </motion.p>
      </div>

      {/* Axis */}
      <div className="mt-4 flex justify-between border-t border-rule pt-2">
        {[0, 200, 400, 600, 800].map((tick) => (
          <span key={tick} className="label-mono tnum text-grey-light">
            {tick}
          </span>
        ))}
      </div>

      {/* Legend */}
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {bands.map((band) => (
          <li key={band.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2 shrink-0"
              style={{ background: band.fill }}
            />
            <span className="label-mono text-grey">{band.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
