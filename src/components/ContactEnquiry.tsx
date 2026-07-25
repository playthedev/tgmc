"use client";

import { useState } from "react";
import { motion } from "motion/react";
import EnquiryForm, { type EnquiryVariant } from "@/components/EnquiryForm";

/**
 * Two routes in, because they are not the same conversation: someone pricing a
 * new system can wait for a callback, someone whose softener died this morning
 * cannot. The service route says the 24-hour window out loud and pushes the
 * phone ahead of the form.
 */

const tabs: { id: EnquiryVariant; label: string; hint: string }[] = [
  { id: "new", label: "New system", hint: "Sizing, supply & installation" },
  { id: "service", label: "Service call", hint: "Something we installed needs attention" },
];

export default function ContactEnquiry() {
  const [mode, setMode] = useState<EnquiryVariant>("new");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Type of enquiry"
        className="grid grid-cols-2 border border-b-0 border-rule"
      >
        {tabs.map((tab) => {
          const active = tab.id === mode;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setMode(tab.id)}
              className="group relative px-5 py-4 text-left transition-colors duration-300 first:border-r first:border-rule"
            >
              {active && (
                <motion.span
                  layoutId="enquiry-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="absolute inset-0 bg-ink"
                />
              )}
              <span className="relative block">
                <span
                  className={`label-mono block transition-colors duration-300 ${
                    active ? "text-paper" : "text-ink"
                  }`}
                >
                  {tab.label}
                </span>
                <span
                  className={`mt-1.5 block text-xs leading-snug transition-colors duration-300 ${
                    active ? "text-paper/60" : "text-grey"
                  }`}
                >
                  {tab.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <EnquiryForm variant={mode} />
    </div>
  );
}
