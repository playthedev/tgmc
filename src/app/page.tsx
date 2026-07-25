import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import StatCounter from "@/components/StatCounter";
import ProductCard from "@/components/ProductCard";
import HeroCollage from "@/components/HeroCollage";
import BrandMarquee from "@/components/BrandMarquee";
import WaterField from "@/components/WaterField";
import HardnessScale from "@/components/HardnessScale";
import MagneticButton from "@/components/MagneticButton";
import ProcessScroll from "@/components/ProcessScroll";
import OpenStatus from "@/components/OpenStatus";
import EnquiryForm from "@/components/EnquiryForm";
import { business, telLink, waLink } from "@/lib/business";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Water Softener Dealers & Installers in Bengaluru",
  description:
    "The General Materials Corporation supplies and installs water softeners, RO systems, sand filters, heat pumps and pumps across Bengaluru. GST verified. Call +91 80482 03826.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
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
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 WHAT WE SUPPLY ────────────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className="container-grid py-20 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label-mono text-grey">
                02 / What we supply — {products.length} lines
              </p>
              <h2 className="display-md mt-4 max-w-xl text-ink">
                Every stage of the chain,{" "}
                <span className="serif-em text-aqua">borewell to tap.</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="label-mono link-draw whitespace-nowrap text-accent"
            >
              All products →
            </Link>
          </div>

          {/* Eleven tiles plus one card that closes the row — a ragged final
              row of empty bordered cells is the thing that gives a grid away. */}
          <div className="grid grid-cols-1 border-l border-t border-rule xs:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 11).map((product, i) => (
              <Reveal
                key={product.slug}
                delayMs={(i % 4) * 70}
                className="border-b border-r border-rule"
              >
                <ProductCard product={product} index={i} />
              </Reveal>
            ))}

            <Reveal delayMs={210} className="border-b border-r border-rule">
              <Link
                href="/products"
                className="group relative flex h-full flex-col justify-between bg-paper-deep p-6 transition-colors duration-500 hover:bg-ink"
              >
                <p className="label-mono text-grey transition-colors duration-500 group-hover:text-paper/60">
                  + {products.length - 11} more
                </p>
                <div>
                  <p className="text-lg font-semibold leading-tight tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-paper">
                    See the full catalogue
                  </p>
                  <span className="label-mono mt-3 inline-flex items-center gap-2 text-accent">
                    All products
                    <span className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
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

      {/* ── 06 ENQUIRY ───────────────────────────────────────────────────── */}
      <section id="enquiry">
        <div className="container-grid py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="label-mono text-grey">06 / Get a quote</p>
              <SplitText
                as="h2"
                text="Tell us what you need. We'll call back within the day."
                accent="within the day."
                className="display-md mt-4 text-ink"
              />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-grey">
                Price depends on water quality, building height and demand. We
                quote after a quick site or phone assessment — never off a
                generic list.
              </p>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
