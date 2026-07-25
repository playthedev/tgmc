"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProductGallery({
  image,
  gallery = [],
  alt,
}: {
  image: string;
  gallery?: string[];
  alt: string;
}) {
  const images = [image, ...gallery.filter((g) => g !== image)];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden border border-rule-strong bg-paper-deep">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[active]}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={images[active]}
              alt={alt}
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-contain p-8 md:p-12"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <span className="label-mono tnum absolute bottom-3 right-4 text-grey-light">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${images.length}`}
              aria-pressed={i === active}
              className={`relative aspect-square border bg-paper-deep transition-colors duration-300 ${
                i === active
                  ? "border-accent"
                  : "border-rule hover:border-rule-strong"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="120px"
                className={`object-contain p-2 transition-opacity duration-300 ${
                  i === active ? "opacity-100" : "opacity-65 hover:opacity-100"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
