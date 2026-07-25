"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A soft light that trails the pointer across a dark passage. Springed, so it
 * lags the cursor slightly — an instant-follow highlight reads as a cheap CSS
 * trick, a lagging one reads as a physical light.
 */
export default function Spotlight({ size = 620 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const opacity = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 90, damping: 26, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 90, damping: 26, mass: 0.7 });
  const so = useSpring(opacity, { stiffness: 70, damping: 24 });

  useEffect(() => {
    const parent = ref.current?.closest("section");
    if (!parent) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function onMove(e: PointerEvent) {
      const rect = parent!.getBoundingClientRect();
      x.set(e.clientX - rect.left - size / 2);
      y.set(e.clientY - rect.top - size / 2);
      opacity.set(1);
    }

    function onLeave() {
      opacity.set(0);
    }

    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y, opacity, size]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{ x: sx, y: sy, opacity: so, width: size, height: size }}
      className="pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-[radial-gradient(circle,rgba(44,154,164,0.16),transparent_62%)] blur-[2px]"
    />
  );
}
