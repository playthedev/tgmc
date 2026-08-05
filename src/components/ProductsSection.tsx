"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { business, telLink } from "@/lib/business";
import { getProduct, products } from "@/lib/products";

/**
 * The full catalogue, on the page itself — there is no /products route to
 * hand off to anymore, so every tile opens its detail in a modal instead.
 */
export default function ProductsSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // A footer/nav link to #product-<slug> should open that product's detail,
  // not just scroll to its tile — this is the one thing a real subpage would
  // have given us for free.
  useEffect(() => {
    function openFromHash() {
      const match = window.location.hash.match(/^#product-(.+)$/);
      if (match && getProduct(match[1])) setOpenSlug(match[1]);
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, i) => (
          <Reveal
            key={product.slug}
            delayMs={(i % 4) * 70}
            className="border-b border-r border-rule"
          >
            <ProductCard product={product} index={i} onOpen={setOpenSlug} />
          </Reveal>
        ))}

        {/* Closes the grid cleanly (12 tiles + this one = 13, even across
            both breakpoints) and catches anything outside the catalogue. */}
        <Reveal delayMs={140} className="border-b border-r border-rule sm:col-span-2 lg:col-span-4">
          <div className="flex flex-col items-start justify-between gap-6 bg-paper-deep p-6 sm:flex-row sm:items-center">
            <div>
              <p className="label-mono text-grey">Not on the list</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-grey">
                We source and install beyond this catalogue. Describe what the
                water is doing and we&apos;ll tell you what actually fixes it.
              </p>
            </div>
            <a href={telLink()} className="btn btn-solid shrink-0">
              Call {business.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>

      <ProductModal slug={openSlug} onClose={() => setOpenSlug(null)} />
    </>
  );
}
