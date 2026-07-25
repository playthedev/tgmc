"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

export default function YouTubeEmbed({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video bg-ink overflow-hidden border border-rule-strong">
      <AnimatePresence initial={false} mode="wait">
        {playing ? (
          <motion.iframe
            key="frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <motion.button
            key="facade"
            type="button"
            onClick={() => setPlaying(true)}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="group absolute inset-0 w-full h-full"
            aria-label={`Play video: ${title}`}
          >
            <Image
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt={title}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover opacity-80 group-hover:opacity-95 transition-opacity"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-accent/90 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:bg-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-4 pb-3 pt-8 text-left">
              <span className="label-mono text-paper">{title}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
