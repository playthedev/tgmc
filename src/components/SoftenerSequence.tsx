"use client";

import { useEffect, useRef, useState } from "react";
import type { HowStep } from "@/lib/products";

type SoftenerSequenceProps = {
  steps: HowStep[];
};

const stageParts = ["inlet", "resin", "loaded", "brine"] as const;

export default function SoftenerSequence({ steps }: SoftenerSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = node.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      const idx = Math.min(
        steps.length - 1,
        Math.floor(progress * steps.length)
      );
      setActive(idx);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [steps.length]);

  return (
    <div
      ref={containerRef}
      className="hidden md:block relative"
      style={{ height: `${steps.length * 100}vh` }}
    >
      <div className="dark-section grain grain-invert sticky top-0 flex h-screen items-center overflow-hidden border-y border-rule">
        <div className="container-grid w-full">
          <div className="grid grid-cols-12 items-center gap-10">
            <div className="col-span-5">
              <SoftenerDiagram activePart={stageParts[active]} />
            </div>
            <div className="col-span-6 col-start-7">
              <p className="label-mono text-accent">
                How a water softener works
              </p>

              <div className="mt-8">
                {steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="border-b border-rule py-4 transition-opacity duration-500 last:border-b-0"
                    style={{ opacity: i === active ? 1 : 0.28 }}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="tnum label-mono shrink-0 text-accent">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-paper">
                          {step.title}
                        </h3>
                        <div
                          className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                          style={{
                            gridTemplateRows: i === active ? "1fr" : "0fr",
                          }}
                        >
                          <p className="max-w-md overflow-hidden text-sm leading-relaxed text-grey">
                            <span className="block pt-2">{step.body}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SoftenerDiagram({ activePart }: { activePart: string }) {
  const dim = (part: string) => (part === activePart ? 1 : 0.25);

  return (
    <svg viewBox="0 0 240 320" className="w-full max-w-sm mx-auto h-auto">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-paper"
      >
        {/* inlet arrow — the dash drift reads as flow, not decoration */}
        <g style={{ opacity: dim("inlet"), transition: "opacity 0.4s" }} className="text-accent">
          <path d="M120 4 v34" stroke="currentColor" strokeDasharray="6 6" className="flow-dash" />
          <path d="M112 30 l8 8 l8 -8" stroke="currentColor" />
        </g>

        {/* vessel */}
        <rect x="70" y="46" width="100" height="180" rx="10" />

        {/* resin beads */}
        <g style={{ opacity: dim("resin"), transition: "opacity 0.4s" }} className="text-accent">
          {Array.from({ length: 24 }).map((_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            return (
              <circle
                key={i}
                cx={82 + col * 15}
                cy={100 + row * 16}
                r="4"
                fill="currentColor"
                stroke="none"
              />
            );
          })}
        </g>

        {/* loaded indicator band */}
        <g style={{ opacity: dim("loaded"), transition: "opacity 0.4s" }}>
          <rect x="70" y="180" width="100" height="46" rx="0" fill="currentColor" opacity="0.08" stroke="none" />
          <line x1="70" y1="180" x2="170" y2="180" strokeDasharray="3 4" />
        </g>

        {/* outlet arrow */}
        <path d="M120 226 v28" strokeDasharray="6 6" className="flow-dash text-aqua-light" stroke="currentColor" />
        <path d="M112 246 l8 8 l8 -8" />
        <text x="120" y="272" textAnchor="middle" className="font-mono" fontSize="9" fill="currentColor" stroke="none">
          SOFT WATER OUT
        </text>

        {/* brine tank */}
        <g style={{ opacity: dim("brine"), transition: "opacity 0.4s" }} className="text-accent">
          <rect x="190" y="130" width="40" height="70" rx="4" />
          <line x1="190" y1="145" x2="230" y2="145" strokeDasharray="2 3" />
          <path d="M190 165 h-20" />
          <path d="M176 159 l-6 6 l6 6" />
          <text x="210" y="212" textAnchor="middle" className="font-mono" fontSize="8" fill="currentColor" stroke="none">
            BRINE
          </text>
        </g>

        <text x="120" y="20" textAnchor="middle" className="font-mono" fontSize="8" fill="currentColor" stroke="none" opacity="0.6">
          HARD WATER IN
        </text>
      </g>
    </svg>
  );
}
