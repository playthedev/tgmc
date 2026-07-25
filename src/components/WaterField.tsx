"use client";

import { useEffect, useRef } from "react";

/**
 * Animated contour field for the hero.
 *
 * The idea is the business itself: water enters turbulent and cloudy from the
 * right, and leaves calm and clean on the left, where the headline sits. So
 * amplitude, high-frequency chop and ink density all fall off as x decreases —
 * which is also what keeps the type legible without a scrim.
 *
 * Moving the pointer drops a "clarity lens" onto the field: locally the chop
 * settles and the lines brighten, the way treated water goes still.
 */

const SPACING = 26; // px between contour lines
const STEP = 9; // px between sampled points along a line
const LENS_RADIUS = 240;

function contour(x: number, y: number, t: number) {
  return (
    Math.sin(x * 0.0118 + t * 0.40) * 1.0 +
    Math.sin(x * 0.0295 - t * 0.61 + y * 0.021) * 0.5 +
    Math.sin(x * 0.0069 + t * 0.19 + y * 0.043) * 0.85 +
    Math.sin((x + y) * 0.0175 - t * 0.29) * 0.32
  );
}

function chop(x: number, y: number, t: number) {
  return (
    Math.sin(x * 0.105 + t * 2.05 + y * 0.31) *
    Math.sin(x * 0.068 - t * 1.63 + y * 0.11)
  );
}

export default function WaterField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let start = performance.now();

    // Pointer target vs. eased actual, so the lens trails the cursor slightly.
    const lens = { x: -9999, y: -9999, tx: -9999, ty: -9999, strength: 0, ts: 0 };

    function resize() {
      if (!canvas || !parent || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now: number) {
      if (!ctx) return;
      const t = (now - start) / 1000;

      lens.x += (lens.tx - lens.x) * 0.075;
      lens.y += (lens.ty - lens.y) * 0.075;
      lens.strength += (lens.ts - lens.strength) * 0.06;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      const rows = Math.ceil(height / SPACING) + 2;

      for (let row = 0; row < rows; row++) {
        const baseY = row * SPACING - SPACING;

        // Every seventh line is drawn in vermillion — a marker contour, the way
        // a survey map indexes every fifth or tenth line.
        const marker = row % 7 === 3;

        ctx.beginPath();

        for (let x = -STEP; x <= width + STEP; x += STEP) {
          // 0 at the left edge (treated, calm) → 1 at the right (raw, turbulent)
          const raw = Math.min(1, Math.max(0, x / Math.max(width, 1)));

          // Clarity lens: settles the field near the pointer.
          const dx = x - lens.x;
          const dy = baseY - lens.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lensAmt =
            dist < LENS_RADIUS
              ? Math.pow(1 - dist / LENS_RADIUS, 2) * lens.strength
              : 0;

          const turbulence = raw * (1 - lensAmt * 0.85);

          const amp = 3 + turbulence * 15;
          const chopAmp = turbulence * turbulence * 7;

          const y =
            baseY +
            contour(x, baseY, t) * amp +
            chop(x, baseY, t) * chopAmp;

          if (x === -STEP) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        // Density follows the same left→right ramp, lifted where the lens is.
        const rowLens =
          Math.abs(baseY - lens.y) < LENS_RADIUS
            ? (1 - Math.abs(baseY - lens.y) / LENS_RADIUS) * lens.strength
            : 0;

        const alpha = (marker ? 0.13 : 0.2) + rowLens * 0.16;

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        const hue = marker ? "221, 68, 8" : "15, 111, 120";
        grad.addColorStop(0, `rgba(${hue}, ${alpha * 0.18})`);
        grad.addColorStop(0.45, `rgba(${hue}, ${alpha * 0.6})`);
        grad.addColorStop(1, `rgba(${hue}, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = marker ? 1.35 : 0.9;
        ctx.stroke();
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    }

    function onPointerMove(e: PointerEvent) {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      lens.tx = e.clientX - rect.left;
      lens.ty = e.clientY - rect.top;
      lens.ts = 1;
    }

    function onPointerLeave() {
      lens.ts = 0;
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(parent);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduced && !raf) {
          start = performance.now() - 1;
          raf = requestAnimationFrame(draw);
        } else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(parent);

    resize();

    if (reduced) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(draw);
      if (!coarse) {
        parent.addEventListener("pointermove", onPointerMove);
        parent.addEventListener("pointerleave", onPointerLeave);
      }
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
