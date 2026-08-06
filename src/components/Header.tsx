"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { business, telLink, waLink } from "@/lib/business";
import NavLink from "@/components/NavLink";
import OpenStatus from "@/components/OpenStatus";

// Anchors are rooted at "/" so they still resolve back to the homepage
// section when clicked from another route (e.g. /gallery) — a bare "#products"
// would resolve relative to the current path instead, breaking navigation there.
const navLinks = [
  { href: "/#products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const sectionIdOf = (href: string) => href.split("#")[1];

// Only in-page anchors participate in scroll-spy — "/gallery" is its own route.
const sectionIds = navLinks
  .filter((l) => l.href.includes("#"))
  .map((l) => sectionIdOf(l.href));

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const { scrollY } = useScroll();

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 12);
    // Only retract once we're clear of the hero, and never while the menu is up.
    setHidden(latest > previous && latest > 320 && !menuOpen);
  });

  // Lock the page behind the overlay.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Single-page nav: highlight whichever section is nearest the middle of
  // the viewport instead of matching a route.
  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter,color] duration-500 ${
          menuOpen ? "text-paper" : "text-ink"
        } ${
          scrolled && !menuOpen
            ? "border-b border-rule bg-paper/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-grid">
          <div className="flex h-[var(--header-h)] items-center justify-between gap-6">
            <Link
              href="/"
              onClick={(e) => {
                setMenuOpen(false);
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="group flex shrink-0 items-center gap-3"
              aria-label={`${business.legalName} — home`}
            >
              <span className="relative block size-10 overflow-hidden md:size-11">
                <Image
                  src={business.logoUrl}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-contain transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  priority
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-[-0.02em] md:text-[17px]">
                  The General Materials Corp.
                </span>
                <span className="label-mono mt-1 text-[9px] opacity-55">
                  Bengaluru · Est. {business.establishedYear}
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={activeSection === sectionIdOf(link.href)}
                />
              ))}
            </nav>

            <div className="hidden items-center gap-5 lg:flex">
              
              
              <a
                href={telLink()}
                className="link-draw font-mono text-sm text-ink transition-colors hover:text-accent"
              >
                {business.phoneDisplay}
              </a>
              <span className="h-4 w-px bg-rule-strong" />
              <a
                href={waLink(
                  "Hi, I'd like to enquire about your water treatment products."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-sm"
              >
                WhatsApp
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="group flex items-center gap-3 lg:hidden"
            >
              <span className="label-mono">{menuOpen ? "Close" : "Menu"}</span>
              <span className="flex h-4 w-6 flex-col justify-center gap-[5px]">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="block h-[1.5px] w-full origin-center bg-current"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="block h-[1.5px] w-full origin-center bg-current"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="dark-section grain grain-invert fixed inset-0 z-40 overflow-y-auto lg:hidden"
          >
            <div className="container-grid flex min-h-full flex-col justify-between pb-14 pt-[calc(var(--header-h)+2.5rem)]">
              <nav aria-label="Mobile">
                <ul>
                  {navLinks.map((link, i) => (
                    <li key={link.href} className="overflow-hidden border-b border-rule">
                      <motion.div
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          duration: 0.7,
                          ease: EASE,
                          delay: 0.18 + i * 0.07,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-baseline justify-between py-5"
                        >
                          <span className="display-md text-paper">{link.label}</span>
                          <span className="label-mono text-grey">
                            0{i + 1}
                          </span>
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
                className="mt-14"
              >
                <OpenStatus />
                <a
                  href={telLink()}
                  className="mt-4 block font-mono text-2xl text-paper"
                >
                  {business.phoneDisplay}
                </a>
                <a
                  href={waLink(
                    "Hi, I'd like to enquire about your water treatment products."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent mt-6 w-full"
                >
                  Enquire on WhatsApp
                </a>
                <p className="label-mono mt-8 text-grey">
                  GST {business.gst}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
