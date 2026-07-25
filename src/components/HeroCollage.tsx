"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Three overlapping plates rather than a grid: each has its own parallax depth
 * against scroll plus a slow, out-of-phase float, so the stack keeps breathing
 * even when the page is still.
 */

const plates = [
  {
    src: "https://5.imimg.com/data5/SELLER/Default/2025/2/491088437/SM/VG/YS/123133381/zerob-as3-water-softener-500x500.jpeg",
    alt: "Zero B AS3 automatic water softener",
    caption: "WS-SERIES",
    box: "left-0 top-[8%] w-[60%] aspect-[4/5]",
    depth: 70,
    float: { y: [0, -12, 0], duration: 9 },
    rotate: -1.1,
    priority: true,
  },
  {
    src: "https://5.imimg.com/data5/SELLER/Default/2025/2/488248151/FE/DA/IS/123133381/ro-water-purifier-500x500.jpg",
    alt: "Reverse osmosis drinking water purifier",
    caption: "RO-SERIES",
    box: "right-0 top-0 w-[44%] aspect-square",
    depth: -46,
    float: { y: [0, 10, 0], duration: 11 },
    rotate: 1.4,
    priority: false,
  },
  {
    src: "https://5.imimg.com/data5/SELLER/Default/2026/7/626328900/CT/AM/JM/123133381/image-1cd70d66-250x250.png",
    alt: "Air source heat pump water heater",
    caption: "HP-SERIES",
    box: "right-[6%] bottom-0 w-[48%] aspect-[4/3]",
    depth: 120,
    float: { y: [0, -8, 0], duration: 13 },
    rotate: -0.6,
    priority: false,
  },
];

export default function HeroCollage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  return (
    <div ref={ref} className="relative h-full w-full">
      {plates.map((plate, i) => (
        <Plate
          key={plate.caption}
          plate={plate}
          index={i}
          progress={scrollYProgress}
          reduced={!!reduced}
        />
      ))}
    </div>
  );
}

function Plate({
  plate,
  index,
  progress,
  reduced,
}: {
  plate: (typeof plates)[number];
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduced: boolean;
}) {
  const rawY = useTransform(progress, [0, 1], [0, plate.depth]);
  const y = useSpring(rawY, { stiffness: 120, damping: 30, mass: 0.5 });

  return (
    // Scroll parallax owns `y` on this element, so the entrance animation lives
    // on a nested one — otherwise the two writes to the same value fight.
    <motion.div
      style={{ y: reduced ? 0 : y }}
      className={`absolute ${plate.box}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: plate.rotate }}
        transition={{
          duration: 1.1,
          delay: 0.25 + index * 0.12,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="h-full w-full"
      >
      <motion.div
        animate={reduced ? {} : { y: plate.float.y }}
        transition={{
          duration: plate.float.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="group relative h-full w-full"
      >
        <div className="img-hover-scale relative h-full w-full overflow-hidden border border-rule-strong bg-paper-deep">
          <Image
            src={plate.src}
            alt={plate.alt}
            fill
            sizes="(min-width: 1024px) 28vw, 55vw"
            className="object-contain p-6 md:p-9"
            priority={plate.priority}
          />

          {/* Register marks — a survey detail, not decoration for its own sake. */}
          <span className="absolute left-2 top-2 size-2 border-l border-t border-rule-strong" />
          <span className="absolute bottom-2 right-2 size-2 border-b border-r border-rule-strong" />
        </div>

        <span className="label-mono absolute -bottom-6 left-0 text-grey-light">
          {plate.caption}
        </span>
      </motion.div>
      </motion.div>
    </motion.div>
  );
}
