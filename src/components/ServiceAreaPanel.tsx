"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { business, telLink } from "@/lib/business";

/**
 * Replaces the map. A pin on a city-wide embed answers a question nobody asked;
 * what a visitor actually wants to know is "do you come to where I live?" — so
 * this filters the real coverage list as they type and answers that directly.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

function normalise(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function ServiceAreaPanel() {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = normalise(query);
    if (!q) return business.serviceAreas;
    return business.serviceAreas.filter((area) => normalise(area).includes(q));
  }, [query]);

  const searching = query.trim().length > 0;
  const exact = searching && matches.length > 0;

  return (
    <div className="border border-rule-strong bg-paper">
      <div className="flex items-center justify-between gap-4 border-b border-rule-strong bg-paper-deep px-5 py-3.5">
        <span className="label-mono text-grey">Where we install</span>
        <span className="tnum label-mono text-grey-light">
          {business.serviceAreas.length} areas
        </span>
      </div>

      <div className="p-5">
        <label htmlFor="area-search" className="label-mono mb-2 block text-grey">
          Check your area
        </label>

        <div className="relative">
          <input
            id="area-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Whitefield"
            autoComplete="off"
            className="peer w-full border-b border-rule-strong bg-transparent pb-2.5 pt-1 text-ink transition-colors duration-300 placeholder:text-grey-light/70 focus:border-accent focus:outline-none"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] peer-focus:scale-x-100" />
        </div>

        {/* Verdict line — the actual answer, not just a filtered list. */}
        <div className="mt-4 min-h-[3.25rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {!searching ? (
              <motion.p
                key="idle"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="text-sm leading-relaxed text-grey"
              >
                Installation and after-sales service across Bengaluru. Start
                typing to check yours.
              </motion.p>
            ) : exact ? (
              <motion.p
                key="hit"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="text-sm leading-relaxed text-ink"
              >
                <span className="text-aqua">✓</span> Yes — we install and
                service in{" "}
                <span className="font-medium">{matches.join(", ")}</span>.
              </motion.p>
            ) : (
              <motion.p
                key="miss"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="text-sm leading-relaxed text-ink"
              >
                Not on our list — which doesn&apos;t mean no. We cover most of
                the city. Call{" "}
                <a href={telLink()} className="link-draw font-mono">
                  {business.phoneDisplay}
                </a>{" "}
                and ask.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {business.serviceAreas.map((area) => {
            const active = matches.includes(area);
            return (
              <motion.li
                key={area}
                animate={{ opacity: searching && !active ? 0.28 : 1 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <button
                  type="button"
                  onClick={() => setQuery(area)}
                  className={`label-mono block border px-3 py-1.5 transition-colors duration-300 ${
                    searching && active
                      ? "border-ink bg-ink text-paper"
                      : "border-rule-strong text-ink hover:border-ink hover:bg-ink hover:text-paper"
                  }`}
                >
                  {area}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
