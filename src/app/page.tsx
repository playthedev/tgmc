import type { Metadata } from "next";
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
import SoftenerSequence from "@/components/SoftenerSequence";
import OpenStatus from "@/components/OpenStatus";
import ContactEnquiry from "@/components/ContactEnquiry";
import ServiceAreaPanel from "@/components/ServiceAreaPanel";
import PhotoGallery from "@/components/PhotoGallery";
import Faq, { type FaqItem } from "@/components/Faq";
import { business, mailLink, telLink, waLink } from "@/lib/business";
import { products, getProduct } from "@/lib/products";
import { catalogCount } from "@/lib/catalog";
import { photoGroups, photoCategories, photoCount } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Water Softener Dealers & Installers in Bengaluru",
  description:
    "The General Materials Corporation supplies and installs water softeners, RO systems, sand filters, heat pumps and pumps across Bengaluru. GST verified. Call +91 99647 50573.",
  alternates: { canonical: "/" },
};

const benefits = [
  {
    title: "Softer skin & hair",
    body: "No mineral film left behind after every wash — soap rinses clean instead of sitting on the skin.",
  },
  {
    title: "Appliances last longer",
    body: "Geysers, taps and pipework stay free of the scale that quietly shortens their working life.",
  },
  {
    title: "Lower water-heating bills",
    body: "A scaled heating element works harder for the same result — softened water cuts that waste.",
  },
  {
    title: "Soap & detergent go further",
    body: "Soft water lets soap foam properly instead of fighting dissolved calcium and magnesium.",
  },
  {
    title: "No white crust on fixtures",
    body: "Taps, shower glass and steel sinks stay clear instead of clouding with mineral deposit.",
  },
  {
    title: "Looks after itself",
    body: "Automatic brine regeneration means the system recharges on a cycle — nothing to remember.",
  },
] as const;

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
  ["Address", business.addressLine2],
  ["Phone", business.phoneDisplay],
  ["Email", business.email],
];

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

const faqItems: FaqItem[] = [
  {
    question: "How do you decide what size system I need?",
    answer:
      "We test hardness, TDS and pressure at your own inlet before quoting anything — those readings vary block to block across Bengaluru, so a number given over the phone before anyone has seen your water is a guess, not a quote.",
  },
  {
    question: "Who actually does the installation?",
    answer:
      "Our own technicians — not a subcontractor handed the job on the morning. The person who sizes your system is accountable for how it performs once it's fitted.",
  },
  {
    question: "What if something goes wrong after it's installed?",
    answer:
      "Call us. We work to a 24-hour response window across Bengaluru and support resin recharge, membrane replacement, motor servicing and annual maintenance on everything we install.",
  },
  {
    question: "Do you install outside the areas listed on this page?",
    answer:
      "Being off the list doesn't mean no — it covers most of the city. Call and ask; we very likely still come.",
  },
  {
    question: "What's the warranty on the equipment?",
    answer:
      "It depends on the equipment — typically 1–5 years across vessels, resin, tanks and compressors depending on the line. Exact terms for your model are confirmed with your quote.",
  },
  {
    question: "How do I actually get a price?",
    answer:
      "Call, WhatsApp or send an enquiry below. We call back — usually the same working day — test your water on site at no charge, then send an itemised quote with the installation scope written down.",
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
                  equipment — tested at your inlet, sized to the reading, and
                  fitted by our own team.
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
                  Left untreated, hardness salts scale your geyser and pipework
                  from the inside, cut heater life, dry out hair and skin, and
                  quietly add to the water-heating bill every month. It is
                  fixable —{" "}
                  <span className="serif-em text-accent">
                    with equipment sized to your water,
                  </span>{" "}
                  not a one-size-fits-all box.
                </p>
              </Reveal>

              <div className="mt-14 max-w-4xl">
                <HardnessScale />
              </div>

              <div className="mt-16">
                <p className="label-mono text-grey">What softening actually gets you</p>
                <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {benefits.map((b, i) => (
                    <Reveal key={b.title} delayMs={i * 60}>
                      <h3 className="text-base font-semibold tracking-[-0.01em] text-ink">
                        {b.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-grey">
                        {b.body}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW A SOFTENER WORKS ─────────────────────────────────────────── */}
      {(() => {
        const softener = getProduct("water-softeners");
        return softener ? <SoftenerSequence steps={softener.howItWorks} /> : null;
      })()}

      {/* ── 02 WHAT WE SUPPLY ────────────────────────────────────────────── */}
      <section id="products" className="scroll-mt-20 border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label-mono text-grey">
                02 / What we supply — {products.length} categories, {catalogCount} models in stock
              </p>
              <h2 className="display-md mt-4 max-w-xl text-ink">
                Every stage of the chain,{" "}
                <span className="serif-em text-aqua">borewell to tap.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-grey">
                Tap any product for specs, how it works, the real models we
                stock with listed prices, and typical building applications.
              </p>
            </div>
          </div>

          <ProductsSection />
        </div>
      </section>

      {/* ── GALLERY ───────────────────────────────────────────────────────── */}
      <section id="gallery" className="scroll-mt-20 border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <p className="label-mono text-grey">Gallery</p>
          <h2 className="display-md mt-4 max-w-xl text-ink">
            {photoCount} real product photos,{" "}
            <span className="serif-em text-aqua">straight from our catalog.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-grey">
            Every image here is pulled from our IndiaMART catalog — the same
            models we quote, supply and install. Filter by category, tap to
            enlarge, enquire straight from the photo.
          </p>
          <div className="mt-12">
            <PhotoGallery groups={photoGroups} categories={photoCategories} />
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
                middleman — every system sized against an actual water test,
                then installed and serviced by us.
              </p>
            </div>

            <div className="md:col-span-8 md:col-start-5">
              {/* DRAFT — attributed to a real, named person; confirm wording
                  with V. Lokeshappa before this goes live. */}
              <Reveal variant="mask">
                <blockquote>
                  <p className="text-[clamp(1.25rem,0.95rem+1.2vw,1.875rem)] font-medium leading-[1.42] tracking-[-0.02em] text-ink">
                    We started in 2021 because too much of what gets sold in
                    this city is a standard box fitted to water nobody
                    measured. That hasn&apos;t changed and neither have we:
                    test the water first, size the system to what the test
                    actually says, and stay reachable after the invoice is
                    paid. If something we installed isn&apos;t doing its job,
                    I would rather hear about it from you than read about it
                    somewhere else.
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

              <ol className="mt-16">
                {principles.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item.title}
                    delayMs={i * 90}
                    className="border-b border-rule py-8 first:pt-0"
                  >
                    <div className="flex gap-6">
                      <span className="tnum label-mono shrink-0 pt-1.5 text-accent">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink line-through decoration-accent decoration-2 md:text-2xl">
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

              <Reveal variant="mask" delayMs={90}>
                <div className="mt-4 border border-rule-strong bg-paper">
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

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-grey">
                Everything above is checkable. If a supplier won&apos;t show
                you their registration, that itself is the answer. See the
                rating and review count for yourself on{" "}
                <a
                  href={business.indiamartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw font-mono text-ink"
                >
                  our IndiaMART profile ↗
                </a>
                .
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
                Installation and after-sales service across Bengaluru, including
                these areas. Not listed? Call and ask — we very likely still come.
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
              <p className="max-w-sm text-sm leading-relaxed text-grey">
                Price depends on water quality, building height and demand. We
                quote after a quick site or phone assessment — never off a
                generic list.
              </p>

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
