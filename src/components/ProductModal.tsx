"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProductGlyph from "@/components/ProductGlyph";
import ProductGallery from "@/components/ProductGallery";
import SpecTable from "@/components/SpecTable";
import ModelsGrid from "@/components/ModelsGrid";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { business, telLink, waLink } from "@/lib/business";
import { getProduct } from "@/lib/products";
import { getCatalogFor } from "@/lib/catalog";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Everything the old /products/[slug] page showed, in an overlay instead of a
 * route — the site is one page now, so "product details" means "opens over
 * this page" rather than "navigates away from it."
 */
export default function ProductModal({
  slug,
  onClose,
}: {
  slug: string | null;
  onClose: () => void;
}) {
  const product = slug ? getProduct(slug) : undefined;
  const catalogItems = product ? getCatalogFor(product.slug) : [];

  useEffect(() => {
    if (!product) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [product, onClose]);

  const waMessage = product
    ? `Hi, I'd like to enquire about ${product.name} (from your website).`
    : "";

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="fixed inset-0 z-[100] overflow-y-auto bg-ink/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          onClick={onClose}
        >
          <div className="min-h-full py-6 md:py-14">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="container-grid max-w-5xl"
            >
              <div className="relative border border-rule-strong bg-paper">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="label-mono absolute right-4 top-4 z-10 flex size-9 items-center justify-center border border-rule-strong bg-paper text-grey transition-colors hover:border-ink hover:text-ink md:right-6 md:top-6"
                >
                  ✕
                </button>

                <div className="p-6 pt-16 md:p-10 md:pt-10">
                  <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12">
                    <div className="md:col-span-6">
                      {!product.image && (
                        <div className="mb-6 size-12 text-accent">
                          <ProductGlyph slug={product.slug} className="h-full w-full" />
                        </div>
                      )}
                      <p className="label-mono text-grey">{product.code}</p>
                      <h2 className="display-md mt-3 text-ink">{product.name}</h2>
                      <p className="lede mt-4 max-w-xl text-grey">{product.oneLiner}</p>

                      <div className="mt-7 flex flex-col gap-3 xs:flex-row">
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

                  <div className="mt-12 space-y-12">
                    <div>
                      <p className="label-mono text-grey">The problem it solves</p>
                      <p className="mt-4 text-base leading-relaxed text-ink">
                        {product.problem}
                      </p>
                    </div>

                    <div>
                      <p className="label-mono text-grey">How it works</p>
                      <ol className="mt-5 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                        {product.howItWorks.map((step, i) => (
                          <li key={step.title} className="flex gap-4">
                            <span className="tnum shrink-0 font-mono text-sm text-accent">
                              0{i + 1}
                            </span>
                            <div>
                              <h3 className="font-semibold text-ink">{step.title}</h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-grey">
                                {step.body}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <p className="label-mono text-grey">Specifications</p>
                      <div className="mt-5">
                        <SpecTable rows={product.specs} />
                      </div>
                    </div>

                    {catalogItems.length > 0 && (
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-4">
                          <p className="label-mono text-grey">
                            Models we stock ({catalogItems.length})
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
                          indicative — final cost depends on your water test,
                          site conditions and installation scope. Call{" "}
                          <a href={telLink()} className="font-mono text-ink underline">
                            {business.phoneDisplay}
                          </a>{" "}
                          to confirm current pricing.
                        </p>
                      </div>
                    )}

                    {product.videos && product.videos.length > 0 && (
                      <div>
                        <p className="label-mono text-grey">Watch it in action</p>
                        <div
                          className={`mt-5 grid grid-cols-1 gap-4 ${
                            product.videos.length > 1 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                          }`}
                        >
                          {product.videos.map((video) => (
                            <YouTubeEmbed key={video.id} videoId={video.id} title={video.title} />
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="label-mono text-grey">Typical application</p>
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
                    </div>

                    <div className="grid grid-cols-1 gap-8 border-t border-rule pt-10 sm:grid-cols-2">
                      <div>
                        <p className="label-mono text-grey">Brands stocked</p>
                        <p className="mt-3 text-sm leading-relaxed text-grey">
                          {product.brandsNote}
                        </p>
                      </div>
                      <div>
                        <p className="label-mono text-grey">Installation notes</p>
                        <p className="mt-3 text-sm leading-relaxed text-grey">
                          {product.installNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
