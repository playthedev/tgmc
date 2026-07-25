import type { Metadata } from "next";
import type { ReactNode } from "react";
import ContactEnquiry from "@/components/ContactEnquiry";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import OpenStatus from "@/components/OpenStatus";
import ServiceAreaPanel from "@/components/ServiceAreaPanel";
import { business, telLink, waLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact — Call, WhatsApp or Send an Enquiry",
  description:
    "Reach The General Materials Corporation for water softener, RO, filtration and pumping equipment enquiries in Bengaluru. Phone, WhatsApp and enquiry form.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  {
    title: "We call you back",
    body: "Usually the same working day. We'll ask a few questions about the building and what the water is doing.",
  },
  {
    title: "We test on site",
    body: "Hardness, TDS and pressure measured at your own inlet. No charge, no obligation to buy anything.",
  },
  {
    title: "You get a real quote",
    body: "Sized to the reading, itemised, with the installation scope written down — not a headline number.",
  },
];

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border border-rule-strong bg-paper">
      <div className="border-b border-rule-strong bg-paper-deep px-5 py-3.5">
        <span className="label-mono text-grey">{title}</span>
      </div>
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Call, WhatsApp, or send the details — we'll get back within the day."
        accent="within the day."
      />

      <section>
        <div className="container-grid py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="space-y-8 md:col-span-5">
              <Reveal variant="mask">
                <Panel title="Reach us">
                  <dl className="divide-y divide-rule">
                    <div className="px-5 py-4">
                      <dt className="label-mono text-grey">Phone</dt>
                      <dd className="mt-1.5">
                        <a
                          href={telLink()}
                          className="link-draw font-mono text-xl text-ink hover:text-accent"
                        >
                          {business.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                    <div className="px-5 py-4">
                      <dt className="label-mono text-grey">WhatsApp</dt>
                      <dd className="mt-1.5">
                        <a
                          href={waLink(
                            "Hi, I'd like to enquire about your water treatment products."
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-draw font-mono text-xl text-ink hover:text-accent"
                        >
                          {business.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                    <div className="px-5 py-4">
                      <dt className="label-mono text-grey">Registered</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                        {business.legalName}
                        <br />
                        {business.addressLine2}
                      </dd>
                    </div>
                    <div className="px-5 py-4">
                      <dt className="label-mono text-grey">GST</dt>
                      <dd className="mt-1.5 font-mono text-sm text-ink">
                        {business.gst}
                      </dd>
                    </div>
                  </dl>
                </Panel>
              </Reveal>

              <Reveal variant="mask" delayMs={80}>
                <Panel title="Working hours">
                  <dl className="divide-y divide-rule">
                    {business.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex justify-between gap-4 px-5 py-3.5"
                      >
                        <dt className="text-sm text-grey">{h.day}</dt>
                        <dd className="text-right font-mono text-sm text-ink">
                          {h.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {/* Live state belongs against the timetable it qualifies. */}
                  <div className="border-t border-rule-strong bg-paper-deep px-5 py-3.5">
                    <OpenStatus />
                  </div>
                </Panel>
              </Reveal>

              <Reveal variant="mask" delayMs={160}>
                <ServiceAreaPanel />
              </Reveal>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <ContactEnquiry />

              <div className="mt-12 border-t border-rule pt-8">
                <p className="label-mono text-grey">What happens next</p>
                <ol className="mt-6">
                  {nextSteps.map((step, i) => (
                    <Reveal
                      as="li"
                      key={step.title}
                      delayMs={i * 90}
                      className="flex gap-5 border-b border-rule py-5 last:border-b-0"
                    >
                      <span className="tnum label-mono shrink-0 pt-1 text-accent">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold tracking-[-0.01em] text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-grey">
                          {step.body}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
