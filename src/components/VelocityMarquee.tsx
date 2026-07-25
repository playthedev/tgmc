"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

/**
 * A marquee that is aware of the page's scroll.
 *
 * It drifts on its own, but scrolling adds to its speed and — past a threshold —
 * flips its direction, with a small skew in the direction of travel. The effect
 * is that the strip feels physically connected to the page rather than looping
 * on a timer beside it.
 */

type VelocityMarqueeProps = {
  items: readonly string[];
  /** Percent of track width per second. Negative drifts left. */
  baseVelocity?: number;
  className?: string;
  itemClassName?: string;
};

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export default function VelocityMarquee({
  items,
  baseVelocity = -3.2,
  className = "",
  itemClassName = "",
}: VelocityMarqueeProps) {
  const reduced = useReducedMotion();

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });
  const skew = useTransform(smoothVelocity, [-2000, 0, 2000], [3.5, 0, -3.5], {
    clamp: true,
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;

    let moveBy = direction.current * baseVelocity * (delta / 1000);

    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;

    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  // Two identical halves; wrapping at -50% makes the seam invisible.
  const half = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ skewX: reduced ? 0 : skew }}
        className="flex w-max"
      >
        <motion.div style={{ x }} className="flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {half.map((item, i) => (
                <div key={`${copy}-${i}`} className="flex shrink-0 items-center">
                  <span className={`whitespace-nowrap px-7 ${itemClassName}`}>
                    {item}
                  </span>
                  <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
