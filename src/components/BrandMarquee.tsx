import { business } from "@/lib/business";
import VelocityMarquee from "@/components/VelocityMarquee";

export default function BrandMarquee() {
  return (
    <section
      aria-label="Brands we stock"
      className="relative border-y border-rule bg-paper-deep py-5 md:py-6"
    >
      <VelocityMarquee
        items={business.brands}
        itemClassName="font-mono text-xl md:text-3xl tracking-tight text-ink/55"
      />
      {/* Feathered edges so names emerge from the page rather than being cut. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-paper-deep to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-paper-deep to-transparent md:w-32" />
    </section>
  );
}
