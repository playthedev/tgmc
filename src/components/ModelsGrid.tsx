import Image from "next/image";
import { waLink } from "@/lib/business";
import type { CatalogItem } from "@/lib/catalog";

export default function ModelsGrid({ items }: { items: CatalogItem[] }) {
  return (
    <div className="grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <a
          key={item.name}
          href={waLink(
            `Hi, I'd like a quote for: ${item.name} (listed ₹${item.price}/${item.unit}). Please confirm current price and availability.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col border-b border-r border-rule p-5 transition-colors duration-500 hover:bg-paper-deep"
        >
          <div className="img-hover-scale relative aspect-[4/3] bg-paper-deep">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
              className="object-contain p-4"
            />
          </div>

          <h3 className="mt-4 text-sm font-semibold leading-snug tracking-[-0.01em] text-ink">
            {item.name}
          </h3>

          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="tnum font-mono text-lg text-accent">
              ₹{item.price}
            </span>
            <span className="label-mono text-grey">/ {item.unit}</span>
          </div>

          <ul className="mt-3.5 flex-1 space-y-1">
            {item.specs.slice(0, 4).map((spec) => (
              <li
                key={spec}
                className="font-mono text-[11px] leading-relaxed text-grey"
              >
                {spec}
              </li>
            ))}
          </ul>

          <span className="label-mono mt-5 inline-flex items-center gap-2 text-accent">
            Enquire on WhatsApp
            <span className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1.5">
              →
            </span>
          </span>

          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-[650ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
          />
        </a>
      ))}
    </div>
  );
}
