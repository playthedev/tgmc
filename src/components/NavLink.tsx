"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

/**
 * The label sits in a fixed-height mask with a duplicate underneath; on hover
 * the pair slides up so the word is replaced by an identical word in
 * vermillion. It reads as a colour change but moves like a physical roller.
 */
export default function NavLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`group relative block py-1 ${className}`}
    >
      <span className="label-mono relative block overflow-hidden">
        <span
          className={`block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full ${
            isActive ? "text-accent" : "text-current"
          }`}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full text-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>

      {isActive && (
        <motion.span
          layoutId="nav-indicator"
          className="absolute -bottom-0.5 left-0 right-0 h-px bg-accent"
          transition={{ type: "spring", stiffness: 480, damping: 38 }}
        />
      )}
    </Link>
  );
}
