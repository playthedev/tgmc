import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductGlyph from "@/components/ProductGlyph";
import ProductGallery from "@/components/ProductGallery";
import SpecTable from "@/components/SpecTable";
import ModelsGrid from "@/components/ModelsGrid";
import SoftenerSequence from "@/components/SoftenerSequence";
import EnquiryForm from "@/components/EnquiryForm";
import SplitText from "@/components/SplitText";
import WaterField from "@/components/WaterField";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { business, telLink, waLink } from "@/lib/business";
import { products, getProduct, type HowStep } from "@/lib/products";
import { getCatalogFor } from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: `${product.name} in Bengaluru — Supply & Installation`,
    description: `${product.oneLiner} Specs, how it works and pricing for ${product.name.toLowerCase()} in Bengaluru. Call ${business.phoneDisplay}.`,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

function StepsList({ steps }: { steps: HowStep[] }) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span className="font-mono text-sm text-accent shrink-0">0{i + 1}</span>
          <div>
            <h3 className="font-semibold text-ink">{step.title}</h3>
            <p className="mt-1.5 text-sm text-grey leading-relaxed">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const waMessage = `Hi, I'd like to enquire about ${product.name} (from the ${product.name} page on your website).`;

  const catalogItems = getCatalogFor(product.slug);
  const numericPrices = catalogItems
    .map((item) => Number(item.price.replace(/,/g, "")))
    .filter((n) => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.problem,
    ...(product.image ? { image: product.image } : {}),
    brand: { "@type": "Organization", name: business.legalName },
    offers:
      numericPrices.length > 0
        ? {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: numericPrices[0],
            highPrice: numericPrices[numericPrices.length - 1],
            offerCount: numericPrices.length,
            availability: "https://schema.org/InStock",
            areaServed: "Bengaluru",
            seller: { "@type": "Organization", name: business.legalName },
          }
        : {
            "@type": "Offer",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            areaServed: "Bengaluru",
            seller: { "@type": "Organization", name: business.legalName },
          },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* BREADCRUMB + HEADER */}
      <section className="relative overflow-hidden border-b border-rule">
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_80%,transparent)]">
          <WaterField />
        </div>

        <div className="container-grid relative py-10 md:py-16">
          <nav aria-label="Breadcrumb" className="label-mono text-grey">
            <Link href="/" className="link-draw transition-colors hover:text-accent">
              Home
            </Link>
            <span className="px-2 text-grey-light">/</span>
            <Link
              href="/products"
              className="link-draw transition-colors hover:text-accent"
            >
              Products
            </Link>
            <span className="px-2 text-grey-light">/</span>
            <span className="text-ink">{product.name}</span>
          </nav>

          <div className="mt-10 grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6">
              {!product.image && (
                <div className="mb-7 size-14 text-accent">
                  <ProductGlyph slug={product.slug} className="h-full w-full" />
                </div>
              )}
              <p className="label-mono text-grey">{product.code}</p>

              <SplitText
                as="h1"
                immediate
                delay={0.1}
                text={product.name}
                className="display-lg mt-3 text-ink"
              />

              <Reveal delayMs={420}>
                <p className="lede mt-5 max-w-xl text-grey">{product.oneLiner}</p>
              </Reveal>

              <Reveal delayMs={520}>
                <div className="mt-8 flex flex-col gap-3 xs:flex-row">
                  <a href={telLink()} className="btn btn-solid">
                    Call {business.phoneDisplay}
                  </a>
                  <a
                    href={waLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    WhatsApp about this
                  </a>
                </div>
              </Reveal>
            </div>

            {product.image && (
              <div className="md:col-span-6">
                <ProductGallery
                  image={product.image}
                  gallery={product.gallery}
                  alt={product.name}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* MAIN CONTENT */}
          <div className="md:col-span-8 py-12 md:py-16 space-y-16">
            {/* Problem */}
            <Reveal>
              <p className="label-mono text-grey">The Problem It Solves</p>
              <p className="mt-4 text-lg leading-relaxed text-ink">{product.problem}</p>
            </Reveal>

            {/* How it works (non-softener) */}
            {product.slug !== "water-softeners" && (
              <Reveal>
                <p className="label-mono text-grey">How It Works</p>
                <div className="mt-5">
                  <StepsList steps={product.howItWorks} />
                </div>
              </Reveal>
            )}

            {/* Specs */}
            <Reveal>
              <p className="label-mono text-grey">Specifications</p>
              <div className="mt-5">
                <SpecTable rows={product.specs} />
              </div>
            </Reveal>

            {/* Real SKUs stocked, with listed prices */}
            {catalogItems.length > 0 && (
              <Reveal>
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <p className="label-mono text-grey">
                    Models We Stock ({catalogItems.length})
                  </p>
                  <span className="label-mono text-grey-light">
                    Tap any model to enquire
                  </span>
                </div>
                <div className="mt-5">
                  <ModelsGrid items={catalogItems} />
                </div>
                <p className="mt-4 text-xs text-grey">
                  Prices shown are our listed IndiaMART prices and are
                  indicative — final cost depends on your water test, site
                  conditions and installation scope. Call{" "}
                  <a
                    href={telLink()}
                    className="font-mono text-ink underline"
                  >
                    {business.phoneDisplay}
                  </a>{" "}
                  to confirm current pricing.
                </p>
              </Reveal>
            )}

            {/* Videos */}
            {product.videos && product.videos.length > 0 && (
              <Reveal>
                <p className="label-mono text-grey">Watch It In Action</p>
                <div
                  className={`mt-5 grid grid-cols-1 gap-4 ${
                    product.videos.length > 1 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                  }`}
                >
                  {product.videos.map((video) => (
                    <YouTubeEmbed key={video.id} videoId={video.id} title={video.title} />
                  ))}
                </div>
              </Reveal>
            )}

            {/* Applications */}
            <Reveal>
              <p className="label-mono text-grey">Typical Application</p>
              <div className="mt-5 grid grid-cols-1 border-l border-t border-rule sm:grid-cols-3">
                {product.applications.map((app) => (
                  <div
                    key={app.label}
                    className="border-b border-r border-rule p-5 transition-colors duration-500 hover:bg-paper-deep"
                  >
                    <h3 className="label-mono text-accent">{app.label}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-grey">
                      {app.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Brands + install */}
            <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="label-mono text-grey">Brands Stocked</p>
                  <p className="mt-3 text-sm text-grey leading-relaxed">
                    {product.brandsNote}
                  </p>
                </div>
                <div>
                  <p className="label-mono text-grey">Installation Notes</p>
                  <p className="mt-3 text-sm text-grey leading-relaxed">
                    {product.installNote}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* STICKY SIDEBAR */}
          <div className="md:col-span-4 py-12 md:py-16">
            <div className="border border-rule-strong bg-paper md:sticky md:top-28">
              <div className="border-b border-rule-strong bg-paper-deep px-5 py-3.5">
                <span className="label-mono text-grey">Quick spec</span>
              </div>
              <dl className="divide-y divide-rule">
                <div className="flex justify-between gap-4 px-5 py-3.5">
                  <dt className="text-sm text-grey">Entry model</dt>
                  <dd className="font-mono text-sm text-ink text-right">
                    {product.specs[0]?.model}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-5 py-3.5">
                  <dt className="text-sm text-grey">Capacity range</dt>
                  <dd className="font-mono text-sm text-ink text-right">
                    {product.specs[0]?.capacity} – {product.specs[product.specs.length - 1]?.capacity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-5 py-3.5">
                  <dt className="text-sm text-grey">Warranty</dt>
                  <dd className="font-mono text-sm text-ink text-right">
                    {product.specs[0]?.warranty}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 px-5 py-3.5">
                  <dt className="text-sm text-grey">Pricing</dt>
                  <dd className="font-mono text-sm text-accent text-right">On request</dd>
                </div>
              </dl>
              <div className="space-y-2.5 border-t border-rule-strong p-5">
                <a href={telLink()} className="btn btn-solid btn-sm w-full">
                  Call now
                </a>
                <a
                  href={waLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-sm w-full"
                >
                  WhatsApp enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SIGNATURE SEQUENCE — water softeners only */}
      {product.slug === "water-softeners" && (
        <>
          <div className="md:hidden container-grid pb-12">
            <p className="label-mono text-grey">How It Works</p>
            <div className="mt-5">
              <StepsList steps={product.howItWorks} />
            </div>
          </div>
          <SoftenerSequence steps={product.howItWorks} />
        </>
      )}

      {/* ENQUIRY */}
      <section className="border-t border-rule">
        <div className="container-grid py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="label-mono text-grey">Enquire</p>
              <SplitText
                as="h2"
                text={`Get a ${product.name.toLowerCase()} quote for your building.`}
                accent="for your building."
                className="display-md mt-4 text-ink"
              />
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <EnquiryForm defaultProduct={product.name} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
