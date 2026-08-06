"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import ProductGlyph from "@/components/ProductGlyph";
import { business, telLink, waLink } from "@/lib/business";
import { getProduct } from "@/lib/products";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Quick view, on purpose kept light: a photo, the catchy line, a couple of
 * headline specs and a way to reach us — not a spec sheet.
 */
export default function ProductModal({
  slug,
  onClose,
}: {
  slug: string | null;
  onClose: () => void;
}) {
  const product = slug ? getProduct(slug) : undefined;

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

  // A couple of headline specs, not the full table.
  const keySpecs = product
    ? [
        {
          label: "Capacity",
          value:
            product.specs.length > 1
              ? `${product.specs[0].capacity} – ${product.specs[product.specs.length - 1].capacity}`
              : product.specs[0]?.capacity,
        },
        { label: "Warranty", value: product.specs[0]?.warranty },
      ].filter((s) => s.value)
    : [];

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
          <div className="flex min-h-full items-center justify-center p-4 py-10 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-rule-strong bg-paper"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="label-mono absolute right-4 top-4 z-10 flex size-9 items-center justify-center border border-rule-strong bg-paper text-grey transition-colors hover:border-ink hover:text-ink"
              >
                ✕
              </button>

              <div className="relative aspect-[5/4] border-b border-rule bg-paper-deep">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 768px) 36rem, 100vw"
                    className="object-contain p-10"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <ProductGlyph
                      slug={product.slug}
                      className="size-20 text-ink/35"
                    />
                  </div>
                )}
              </div>

              <div className="p-7 md:p-9">
                <p className="label-mono text-grey">{product.code}</p>
                <h2 className="display-md mt-3 text-ink">{product.name}</h2>
                <p className="serif-em mt-3 text-2xl text-accent md:text-3xl">
                  {product.tagline}
                </p>

                {keySpecs.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {keySpecs.map((s) => (
                      <span
                        key={s.label}
                        className="label-mono border border-rule-strong px-3 py-1.5 text-ink"
                      >
                        {s.label}: <span className="text-accent">{s.value}</span>
                      </span>
                    ))}
                  </div>
                )}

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
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
