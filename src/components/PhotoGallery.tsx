"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { waLink } from "@/lib/business";
import type { PhotoCategory, PhotoGroup } from "@/lib/photos";

const EASE = [0.16, 1, 0.3, 1] as const;

type Photo = {
  key: string;
  src: string;
  title: string;
  price: string;
  category: PhotoCategory;
};

export default function PhotoGallery({
  groups,
  categories,
}: {
  groups: PhotoGroup[];
  categories: PhotoCategory[];
}) {
  const allPhotos: Photo[] = useMemo(
    () =>
      groups.flatMap((group) =>
        group.images.map((src, i) => ({
          key: `${group.slug}-${i}`,
          src,
          title: group.title,
          price: group.price,
          category: group.category,
        }))
      ),
    [groups]
  );

  const [active, setActive] = useState<"All" | PhotoCategory>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? allPhotos
        : allPhotos.filter((p) => p.category === active),
    [allPhotos, active]
  );

  useEffect(() => {
    if (openIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") {
        setOpenIndex((i) => (i === null ? i : (i + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setOpenIndex((i) =>
          i === null ? i : (i - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, filtered.length]);

  const current = openIndex !== null ? filtered[openIndex] : null;

  return (
    <>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActive(cat);
              setOpenIndex(null);
            }}
            className={`label-mono shrink-0 whitespace-nowrap border px-3.5 py-2 transition-colors duration-300 ${
              active === cat
                ? "border-ink bg-ink text-paper"
                : "border-rule text-grey hover:border-rule-strong hover:text-ink"
            }`}
          >
            {cat === "All" ? `All (${allPhotos.length})` : cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((photo, i) => (
          <button
            key={photo.key}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`View ${photo.title}`}
            className="group relative aspect-square overflow-hidden border border-rule bg-paper-deep transition-colors duration-300 hover:border-rule-strong"
          >
            <Image
              src={photo.src}
              alt={photo.title}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              className="object-contain p-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 px-3 py-2 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">
              <p className="truncate text-xs font-medium text-paper">
                {photo.title}
              </p>
              <p className="tnum font-mono text-[11px] text-aqua-light">
                {photo.price}
              </p>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="dark-section fixed inset-0 z-[100] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <div className="container-grid flex items-center justify-between py-5">
              <div>
                <p className="text-sm font-medium text-paper">
                  {current.title}
                </p>
                <p className="tnum font-mono text-xs text-aqua-light">
                  {current.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close"
                className="label-mono text-paper/70 hover:text-paper"
              >
                Close ✕
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-6">
              <button
                type="button"
                onClick={() =>
                  setOpenIndex((i) =>
                    i === null ? i : (i - 1 + filtered.length) % filtered.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center border border-rule-strong text-2xl text-paper/70 transition-colors hover:text-paper md:left-6"
              >
                ‹
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative aspect-square w-full max-w-lg"
                >
                  <Image
                    src={current.src}
                    alt={current.title}
                    fill
                    sizes="(min-width: 768px) 32rem, 90vw"
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() =>
                  setOpenIndex((i) =>
                    i === null ? i : (i + 1) % filtered.length
                  )
                }
                aria-label="Next photo"
                className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center border border-rule-strong text-2xl text-paper/70 transition-colors hover:text-paper md:right-6"
              >
                ›
              </button>
            </div>

            <div className="container-grid flex flex-wrap items-center justify-between gap-4 border-t border-rule py-5">
              <span className="label-mono tnum text-grey">
                {openIndex !== null ? openIndex + 1 : 0} /{" "}
                {filtered.length}
              </span>
              <a
                href={waLink(
                  `Hi, I'd like a quote for: ${current.title} (listed ${current.price}). Please confirm current price and availability.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-sm"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
