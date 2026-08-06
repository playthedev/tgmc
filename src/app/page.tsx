import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import StatCounter from "@/components/StatCounter";
import ProductsSection from "@/components/ProductsSection";
import HeroCollage from "@/components/HeroCollage";
import BrandMarquee from "@/components/BrandMarquee";
import WaterField from "@/components/WaterField";
import HardnessScale from "@/components/HardnessScale";
import MagneticButton from "@/components/MagneticButton";
import ProcessScroll from "@/components/ProcessScroll";
import OpenStatus from "@/components/OpenStatus";
import ContactEnquiry from "@/components/ContactEnquiry";
import ServiceAreaPanel from "@/components/ServiceAreaPanel";
import Faq, { type FaqItem } from "@/components/Faq";
import { business, mailLink, telLink, waLink } from "@/lib/business";
import { photoPreview, photoCount } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Water Softener Dealers & Installers in Bengaluru",
  description:
    "The General Materials Corporation supplies and installs water softeners, RO systems, sand filters, heat pumps and pumps across Bengaluru. GST verified. Call +91 99647 50573.",
  alternates: { canonical: "/" },
};

const benefits = [
  "Softer skin & hair",
  "Longer-lasting appliances",
  "Lower water-heating bills",
  "Less soap & detergent",
  "No mineral crust on fixtures",
  "Looks after itself",
];

const registeredDetails: [string, string][] = [
  ["GST", business.gst],
  ["Established", String(business.establishedYear)],
  ["Rating", `${business.rating}★ (${business.reviewCount} reviews)`],
  ["Phone", business.phoneDisplay],
  ["Email", business.email],
];

const faqItems: FaqItem[] = [
  {
    question: "How do you decide what size system I need?",
    answer: "We test your water on site first — the size follows the reading, not a price list.",
  },
  {
    question: "Who does the installation?",
    answer: "Our own technicians, every time — not a subcontractor.",
  },
  {
    question: "What if something goes wrong after?",
    answer: "Call us. We work to a 24-hour response window across Bengaluru.",
  },
  {
    question: "Do you cover my area?",
    answer: "Probably — we cover most of Bengaluru. Call and ask.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-rule">
        {/* Live contour field; masked at the edges so it dissolves into paper. */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
          <WaterField />
        </div>

        <div className="container-grid relative">
          <div className="grid grid-cols-1 items-center gap-16 pb-20 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
            <div className="lg:col-span-6 xl:col-span-6">
              <Reveal variant="mask">
                <p className="label-mono text-accent">
                  Water treatment &amp; pumping systems — Bengaluru
                </p>
              </Reveal>

              <SplitText
                as="h1"
                immediate
                delay={0.15}
                text="We supply and install the equipment that fixes Bengaluru's hard water."
                accent="hard water."
                className="display-xl mt-6 text-ink"
              />

              <Reveal delayMs={650}>
                <p className="lede mt-8 max-w-xl text-grey">
                  Softeners, sand filters, drinking RO, heat pumps and pumping
                  equipment — sized to your water, fitted by our own team.
                </p>
              </Reveal>

              <Reveal delayMs={760}>
                <div className="mt-10 flex flex-col gap-3 xs:flex-row">
                  <MagneticButton href={telLink()} className="btn btn-solid">
                    Call {business.phoneDisplay}
                  </MagneticButton>
                  <MagneticButton
                    href={waLink(
                      "Hi, I'd like to enquire about your water treatment products."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    WhatsApp enquiry
                  </MagneticButton>
                </div>
              </Reveal>

              <Reveal delayMs={880}>
                <dl className="mt-14 grid max-w-lg grid-cols-3 border-t border-rule pt-5">
                  <div>
                    <dt className="label-mono text-grey">Rating</dt>
                    <dd className="tnum mt-1.5 font-mono text-lg text-ink">
                      {business.rating}
                      <span className="ml-1 text-accent">★</span>
                      <span className="ml-1.5 text-xs text-grey-light">
                        ({business.reviewCount})
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="label-mono text-grey">Verified</dt>
                    <dd className="mt-1.5 font-mono text-sm text-ink">
                      IndiaMART
                    </dd>
                  </div>
                  <div>
                    <dt className="label-mono text-grey">GST</dt>
                    <dd className="mt-1.5 break-all font-mono text-sm text-ink">
                      {business.gst}
                    </dd>
                  </div>
                </dl>
              </Reveal>

              <Reveal delayMs={980}>
                <div className="mt-6">
                  <OpenStatus />
                </div>
              </Reveal>
            </div>

            <div className="relative h-[430px] sm:h-[520px] lg:col-span-5 lg:col-start-8 lg:h-[600px]">
              <HeroCollage />
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
          <span className="scroll-cue relative block h-12 w-px overflow-hidden bg-rule-strong" />
        </div>
      </section>

      <BrandMarquee />

      {/* ── 01 THE PROBLEM ───────────────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">01 / The problem</p>
            </div>

            <div className="md:col-span-9">
              <Reveal variant="mask">
                <p className="text-[clamp(1.375rem,1rem+1.5vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
                  Hard water damages your skin, your geyser and your bill —{" "}
                  <span className="serif-em text-accent">
                    and it&apos;s fixable.
                  </span>
                </p>
              </Reveal>

              <div className="mt-14 max-w-4xl">
                <HardnessScale />
              </div>

              <ul className="mt-10 flex flex-wrap gap-2">
                {benefits.map((b, i) => (
                  <Reveal as="li" key={b} delayMs={i * 40}>
                    <span className="label-mono block border border-rule-strong px-3.5 py-2 text-ink">
                      {b}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 WHAT WE SUPPLY ────────────────────────────────────────────── */}
      <section id="products" className="scroll-mt-20 border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="mb-12">
            <p className="label-mono text-grey">02 / What we supply</p>
            <h2 className="display-md mt-4 max-w-xl text-ink">
              Every stage of the chain,{" "}
              <span className="serif-em text-aqua">borewell to tap.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-grey">
              Tap any product for photos, pricing and key specs.
            </p>
          </div>

          <ProductsSection />
        </div>
      </section>

      {/* ── GALLERY (preview) ────────────────────────────────────────────── */}
      <section id="gallery" className="scroll-mt-20 border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label-mono text-grey">Gallery</p>
              <h2 className="display-md mt-4 max-w-xl text-ink">
                The products,{" "}
                <span className="serif-em text-aqua">in real photos.</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="btn btn-ghost shrink-0"
            >
              View all {photoCount} photos →
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {photoPreview.map((photo, i) => (
              <Reveal key={photo.key} delayMs={i * 40}>
                <Link
                  href="/gallery"
                  aria-label={`View full gallery — ${photo.category}`}
                  className="group relative block aspect-square overflow-hidden border border-rule bg-paper-deep transition-colors duration-300 hover:border-rule-strong"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(min-width: 768px) 20vw, 33vw"
                    className="object-contain p-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 px-3 py-2 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">
                    <span className="block truncate text-xs font-medium text-paper">
                      {photo.category}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 HOW WE WORK ───────────────────────────────────────────────── */}
      <ProcessScroll />

      {/* ── 04 BY THE NUMBERS ────────────────────────────────────────────── */}
      <section className="border-b border-rule bg-paper-deep">
        <div className="container-grid py-16 md:py-20">
          <p className="label-mono mb-12 text-grey">04 / By the numbers</p>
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

      {/* ── ABOUT ─────────────────────────────────────────────────────────── */}
      <section id="about" className="scroll-mt-20 border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">About TGMC</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-grey">
                A Bengaluru supply and installation team, not a resale
                middleman.
              </p>
            </div>

            <div className="md:col-span-8 md:col-start-5">
              <Reveal variant="mask">
                <p className="text-[clamp(1.25rem,0.95rem+1.2vw,1.875rem)] font-medium leading-[1.42] tracking-[-0.02em] text-ink">
                  We test the water first, size the system to match, and stay
                  reachable{" "}
                  <span className="serif-em text-accent">
                    after the invoice is paid.
                  </span>
                </p>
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

              <Reveal variant="mask" delayMs={90}>
                <div className="mt-10 border border-rule-strong bg-paper">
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

              <p className="mt-5 text-sm leading-relaxed text-grey">
                Verified on{" "}
                <a
                  href={business.indiamartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw font-mono text-ink"
                >
                  IndiaMART ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">Frequently asked</p>
            </div>
            <div className="md:col-span-8 md:col-start-5">
              <Faq items={faqItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 SERVICE COVERAGE ──────────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="label-mono text-grey">05 / Service coverage</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-grey">
                Not listed? Call and ask — we very likely still come.
              </p>
            </div>

            <div className="md:col-span-9">
              <ul className="flex flex-wrap gap-2">
                {business.serviceAreas.map((area, i) => (
                  <Reveal
                    as="li"
                    key={area}
                    delayMs={i * 35}
                    className="group"
                  >
                    <span className="label-mono block border border-rule-strong px-3.5 py-2 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper">
                      {area}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 ENQUIRY / CONTACT ─────────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-20">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="space-y-8 md:col-span-5">
              <p className="label-mono text-grey">06 / Get a quote</p>
              <SplitText
                as="h2"
                text="Tell us what you need. We'll call back within the day."
                accent="within the day."
                className="display-md text-ink"
              />

              <Reveal variant="mask">
                <div className="border border-rule-strong bg-paper">
                  <div className="border-b border-rule-strong bg-paper-deep px-5 py-3.5">
                    <span className="label-mono text-grey">Reach us</span>
                  </div>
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
                      <dt className="label-mono text-grey">Email</dt>
                      <dd className="mt-1.5">
                        <a
                          href={mailLink()}
                          className="link-draw font-mono text-lg text-ink hover:text-accent"
                        >
                          {business.email}
                        </a>
                      </dd>
                    </div>
                    <div className="px-5 py-4">
                      <dt className="label-mono text-grey">Address</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                        {business.legalName}
                        <br />
                        {business.addressLine2}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal variant="mask" delayMs={80}>
                <div className="border border-rule-strong bg-paper">
                  <div className="border-b border-rule-strong bg-paper-deep px-5 py-3.5">
                    <span className="label-mono text-grey">Working hours</span>
                  </div>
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
                  <div className="border-t border-rule-strong bg-paper-deep px-5 py-3.5">
                    <OpenStatus />
                  </div>
                </div>
              </Reveal>

              <Reveal variant="mask" delayMs={160}>
                <ServiceAreaPanel />
              </Reveal>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <ContactEnquiry />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
