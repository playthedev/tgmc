"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { business, telLink, waLink } from "@/lib/business";
import { products } from "@/lib/products";

export type EnquiryVariant = "new" | "service";

type EnquiryFormProps = {
  defaultProduct?: string;
  className?: string;
  /** "service" collects a fault report from an existing customer instead. */
  variant?: EnquiryVariant;
};

const EASE = [0.16, 1, 0.3, 1] as const;

const fieldClass =
  "peer w-full border-b border-rule-strong bg-transparent pb-2.5 pt-1 text-ink " +
  "placeholder:text-grey-light/70 focus:outline-none focus:border-accent " +
  "transition-colors duration-300";

function Field({
  id,
  label,
  className = "",
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="label-mono mb-2 block text-grey">
        {label}
      </label>
      {children}
      {/* Second rule that draws across on focus, over the resting hairline. */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] peer-focus:scale-x-100" />
    </div>
  );
}

export default function EnquiryForm({
  defaultProduct,
  className = "",
  variant = "new",
}: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const isService = variant === "service";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const locality = String(form.get("locality") || "").trim();

    const message = isService
      ? [
          `SERVICE CALL request from ${business.shortName} website:`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Equipment: ${String(form.get("product") || "Not specified")}`,
          `Issue: ${String(form.get("issue") || "").trim()}`,
          `Locality: ${locality}`,
        ].join("\n")
      : [
          `Enquiry from ${business.shortName} website:`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Product interest: ${String(form.get("product") || "General enquiry")}`,
          `Locality: ${locality}`,
        ].join("\n");

    setSubmitted(true);
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className={`relative border border-rule bg-paper-deep ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="p-7 md:p-9"
          >
            <p className="label-mono text-accent">
              {isService ? "Service request ready" : "Enquiry ready"}
            </p>
            <p className="mt-3 text-lg leading-relaxed text-ink">
              We&apos;ve opened WhatsApp with your details filled in — just hit
              send. If it didn&apos;t open, call{" "}
              <a href={telLink()} className="link-draw font-mono">
                {business.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="label-mono link-draw mt-6 text-grey hover:text-accent"
            >
              ← Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key={`form-${variant}`}
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="p-7 md:p-9"
          >
            {isService && (
              <p className="mb-8 border-l-2 border-accent bg-paper/60 py-3 pl-4 text-sm leading-relaxed text-ink">
                Something down right now? Calling is faster —{" "}
                <a href={telLink()} className="link-draw font-mono">
                  {business.phoneDisplay}
                </a>
                . We work to a 24-hour response window across Bengaluru.
              </p>
            )}

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              <Field id={`${variant}-name`} label="Name">
                <input
                  id={`${variant}-name`}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className={fieldClass}
                />
              </Field>

              <Field id={`${variant}-phone`} label="Phone">
                <input
                  id={`${variant}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  pattern="[0-9+\s-]{7,15}"
                  placeholder="98450 XXXXX"
                  className={`${fieldClass} font-mono`}
                />
              </Field>

              <Field
                id={`${variant}-product`}
                label={isService ? "What's installed" : "Product interest"}
              >
                <select
                  id={`${variant}-product`}
                  name="product"
                  defaultValue={defaultProduct ?? ""}
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="">
                    {isService ? "Not sure of the model" : "Not sure / general enquiry"}
                  </option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-0 text-grey"
                >
                  ▾
                </span>
              </Field>

              <Field id={`${variant}-locality`} label="Locality">
                <input
                  id={`${variant}-locality`}
                  name="locality"
                  type="text"
                  required
                  placeholder="e.g. Whitefield"
                  className={fieldClass}
                />
              </Field>

              {isService && (
                <Field
                  id="service-issue"
                  label="What's it doing"
                  className="md:col-span-2"
                >
                  <textarea
                    id="service-issue"
                    name="issue"
                    required
                    rows={3}
                    placeholder="e.g. water is hard again after regeneration, or the pump won't cut off"
                    className={`${fieldClass} resize-none`}
                  />
                </Field>
              )}
            </div>

            <button type="submit" className="btn btn-accent mt-9 w-full md:w-auto">
              {isService
                ? "Send service request on WhatsApp"
                : "Send enquiry on WhatsApp"}
            </button>

            <p className="mt-4 text-xs leading-relaxed text-grey">
              Opens WhatsApp with your details pre-filled — nothing is stored on
              this site. Prefer to talk?{" "}
              <a href={telLink()} className="link-draw font-mono text-ink">
                {business.phoneDisplay}
              </a>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
