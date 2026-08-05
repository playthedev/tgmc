"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import ProductGlyph from "@/components/ProductGlyph";
import type { Product } from "@/lib/products";

/**
 * The image drifts a few pixels against the pointer inside its frame, the code
 * label swaps for an arrow, and a vermillion rule wipes across the base. All
 * three are small; together they make the tile feel picked up rather than lit.
 * Opens the product's detail in a modal (the site is one page, so there's
 * nowhere else for it to navigate to).
 */
export default function ProductCard({
  product,
  index,
  onOpen,
}: {
  product: Product;
  index?: number;
  onOpen: (slug: string) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 150, damping: 20, mass: 0.6 });

  const imgX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  function onMove(e: MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <button
      ref={ref}
      type="button"
      id={`product-${product.slug}`}
      onClick={() => onOpen(product.slug)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative flex h-full w-full scroll-mt-28 flex-col bg-paper text-left transition-colors duration-500 hover:bg-paper-deep"
    >
      <div className="relative aspect-[5/4] overflow-hidden border-b border-rule bg-paper-deep">
        {product.image ? (
          <motion.div style={{ x: imgX, y: imgY }} className="absolute inset-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-contain p-8 transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ProductGlyph
              slug={product.slug}
              className="size-16 text-ink/35 transition-colors duration-500 group-hover:text-accent"
            />
          </div>
        )}

        {index !== undefined && (
          <span className="tnum label-mono absolute left-4 top-4 text-grey-light">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="label-mono text-grey">{product.code}</p>
          <span
            aria-hidden="true"
            className="translate-x-[-6px] text-accent opacity-0 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:opacity-100"
          >
            →
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-tight tracking-[-0.02em] text-ink">
          {product.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-grey">
          {product.oneLiner}
        </p>
      </div>

      {/* Rule that wipes across the base on hover. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-[650ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
      />
    </button>
  );
}
