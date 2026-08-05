"use client";

import { useState } from "react";
import { business, telLink } from "@/lib/business";

export type FaqItem = { question: string; answer: string };

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-rule border-t border-rule">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpen(expanded ? null : i)}
              aria-expanded={expanded}
              aria-controls={`faq-${i}`}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="text-lg font-medium tracking-[-0.01em] text-ink md:text-xl">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="tnum shrink-0 font-mono text-xl text-accent transition-transform duration-500"
                style={{
                  transform: expanded ? "rotate(45deg)" : "rotate(0deg)",
                  transitionTimingFunction: `cubic-bezier(${EASE.join(",")})`,
                }}
              >
                +
              </span>
            </button>
            <div
              id={`faq-${i}`}
              className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
            >
              <p className="max-w-2xl overflow-hidden pb-6 text-sm leading-relaxed text-grey">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
      <div className="py-6 text-sm text-grey">
        Something else on your mind? Call{" "}
        <a href={telLink()} className="link-draw font-mono text-ink">
          {business.phoneDisplay}
        </a>{" "}
        and ask.
      </div>
    </div>
  );
}
