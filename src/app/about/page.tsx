import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import StatCounter from "@/components/StatCounter";
import BrandMarquee from "@/components/BrandMarquee";
import { business, telLink, waLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Us — Water Treatment Specialists in Bengaluru",
  description:
    "The General Materials Corporation — GST registered, IndiaMART Verified Supplier of water softeners, filtration and pumping equipment across Bengaluru.",
  alternates: { canonical: "/about" },
};

/**
 * DRAFT — this is put in a real person's mouth. It makes no claim that isn't
 * already stated elsewhere on the site (test-first sizing, own installers,
 * after-sales support), but it still needs sign-off before publishing.
 */
const statement =
  "We started in 2021 because too much of what gets sold in this city is a standard box fitted to water nobody measured. That hasn't changed and neither have we: test the water first, size the system to what the test actually says, and stay reachable after the invoice is paid. If something we installed isn't doing its job, I would rather hear about it from you than read about it somewhere else.";

const principles = [
  {
    title: "Quote before we test",
    body: "Hardness, TDS and pressure vary block to block, sometimes street to street, across Bengaluru. A number given over the phone before anyone has seen your water is a guess dressed up as a price.",
  },
  {
    title: "Subcontract the installation",
    body: "Fitting and plumbing integration is done by our own technicians. The person who sized your system is the person accountable for how it performs once it's on the wall.",
  },
  {
    title: "Disappear after the sale",
    body: "Resin recharge, membrane replacement, motor servicing and annual maintenance — we support what we install, for individual homes and apartment communities alike.",
  },
];

const registeredDetails: [string, string][] = [
  ["Legal name", business.legalName],
  ["Legal status", business.legalStatus],
  ["Nature of business", business.natureOfBusiness],
  ["Established", String(business.establishedYear)],
  ["CEO", business.ceo],
  ["Team size", business.teamSize],
  ["Banker", business.banker],
  ["GST", business.gst],
  ["Marketplace status", "IndiaMART Verified Supplier"],
  ["Rating", `${business.rating}★ (${business.reviewCount} reviews)`],
  ["Registered city", business.city],
  ["Phone", business.phoneDisplay],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About TGMC"
        title="A Bengaluru supply and installation team, not a resale middleman."
        accent="not a resale middleman."
        lede="We supply and install water softeners, filtration, RO, heat pumps, solar water heating and pumping equipment for homes, apartment communities and commercial buildings across the city — every system sized against an actual water test and building demand, then installed and serviced by us."
      />

      <BrandMarquee />

      {/* ── PROPRIETOR'S STATEMENT ───────────────────────────────────────────
          DRAFT COPY — attributed to a real, named person. Confirm the wording
          with V. Lokeshappa before this goes live, or replace `statement`. */}
      <section className="border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">From the proprietor</p>
            </div>

            <div className="md:col-span-8 md:col-start-5">
              <Reveal variant="mask">
                <blockquote>
                  <p className="text-[clamp(1.25rem,0.95rem+1.2vw,1.875rem)] font-medium leading-[1.42] tracking-[-0.02em] text-ink">
                    {statement}
                  </p>
                </blockquote>
              </Reveal>

              <Reveal delayMs={220}>
                <div className="mt-9 flex items-center gap-4 border-t border-rule pt-6">
                  <span className="serif-em text-3xl text-accent md:text-4xl">
                    {business.ceo}
                  </span>
                  <span className="h-6 w-px bg-rule-strong" />
                  <span className="label-mono text-grey">
                    Proprietor · {business.legalName}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-paper-deep">
        <div className="container-grid py-16 md:py-20">
          <p className="label-mono mb-12 text-grey">By the numbers</p>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
            {business.stats.map((stat, i) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section grain grain-invert border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">What we are</p>
              <h2 className="display-md mt-5 max-w-xs text-paper">
                Three things{" "}
                <span className="serif-em text-aqua-light">we won&apos;t do.</span>
              </h2>
            </div>

            <div className="md:col-span-8 md:col-start-5">
              <ol>
                {principles.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item.title}
                    delayMs={i * 90}
                    className="border-b border-rule py-8 first:pt-0 last:border-b-0"
                  >
                    <div className="flex gap-6">
                      <span className="tnum label-mono shrink-0 pt-1.5 text-accent">
                        0{i + 1}
                      </span>
                      <div>
                        {/* Struck through, so the title reads as the refusal
                            the section heading promises. */}
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-paper/55 line-through decoration-accent decoration-2 md:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-xl leading-relaxed text-grey">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">Verification</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-grey">
                Everything on this page is checkable. If a supplier won&apos;t
                show you their registration, that itself is the answer.
              </p>
            </div>

            <div className="md:col-span-7 md:col-start-5">
              <Reveal variant="mask">
                <div className="border border-rule-strong bg-paper">
                  <div className="border-b border-rule-strong bg-paper-deep px-5 py-3.5">
                    <span className="label-mono text-grey">
                      Registered business details
                    </span>
                  </div>
                  <dl className="divide-y divide-rule">
                    {registeredDetails.map(([k, v]) => (
                      <div
                        key={k}
                        className="flex justify-between gap-6 px-5 py-3.5 transition-colors duration-300 hover:bg-paper-deep"
                      >
                        <dt className="text-sm text-grey">{k}</dt>
                        <dd className="text-right font-mono text-sm text-ink">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <div className="mt-8 flex flex-col gap-3 xs:flex-row">
                <a href={telLink()} className="btn btn-solid">
                  Call {business.phoneDisplay}
                </a>
                <a
                  href={waLink("Hi, I'd like to know more about TGMC.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing move. Deliberately NOT another call/WhatsApp block — the
          footer already closes every page with one. This pushes forward into
          the catalogue instead of repeating the CTA directly beneath it. */}
      <Link
        href="/products"
        className="group block border-t border-rule bg-paper-deep transition-colors duration-500 hover:bg-ink"
      >
        <div className="container-grid py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="label-mono text-grey transition-colors duration-500 group-hover:text-paper/60">
                Next
              </p>
              <p className="display-lg mt-4 max-w-2xl text-ink transition-colors duration-500 group-hover:text-paper">
                See what we{" "}
                <span className="serif-em text-accent">actually stock.</span>
              </p>
            </div>
            <span
              aria-hidden="true"
              className="text-5xl text-accent transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-4 md:text-7xl"
            >
              →
            </span>
          </div>
        </div>
      </Link>
    </>
  );
}
