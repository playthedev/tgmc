import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { catalogCount } from "@/lib/catalog";
import { business, telLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "Water Treatment & Pumping Equipment — Full Product Range",
  description:
    "Water softeners, sand filters, RO systems, heat pumps, pressure pumps, solar water heating and more — supplied and installed across Bengaluru by TGMC.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product range"
        title={`${products.length} categories, ${catalogCount} models in stock — sized, supplied and installed by one team.`}
        accent="one team."
        lede="Every category links through to specs, how it works, the real models we stock with listed prices, typical building applications and a direct enquiry. Not sure what you need? Call and we'll walk you through it."
      />

      <section>
        <div className="container-grid py-16 md:py-24">
          <div className="grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal
                key={product.slug}
                delayMs={(i % 3) * 70}
                className="border-b border-r border-rule"
              >
                <ProductCard product={product} index={i} />
              </Reveal>
            ))}

            {/* 13 tiles + this one closes the two-column grid exactly; spanning
                two columns closes the three-column grid exactly. No orphans at
                either breakpoint. */}
            <Reveal
              delayMs={140}
              className="border-b border-r border-rule lg:col-span-2"
            >
              <div className="flex h-full flex-col justify-between gap-8 bg-paper-deep p-8">
                <p className="label-mono text-grey">Not on the list</p>
                <div>
                  <p className="display-md max-w-md text-ink">
                    Tell us the problem, not the product.
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-grey">
                    We source and install beyond this catalogue. Describe what
                    the water is doing and we&apos;ll tell you what actually
                    fixes it.
                  </p>
                  <a href={telLink()} className="btn btn-solid mt-7">
                    Call {business.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
