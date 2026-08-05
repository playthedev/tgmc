import Link from "next/link";
import Reveal from "@/components/Reveal";
import OpenStatus from "@/components/OpenStatus";
import { business, mailLink, telLink, waLink } from "@/lib/business";
import { products } from "@/lib/products";

const half = Math.ceil(products.length / 2);

export default function Footer() {
  return (
    <footer className="dark-section grain grain-invert relative overflow-hidden pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="container-grid relative z-10">
        {/* Closing call to action */}
        <div className="grid grid-cols-1 gap-10 border-b border-rule py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <Reveal variant="mask">
              <h2 className="display-lg text-paper">
                Get your water{" "}
                <span className="serif-em text-aqua-light">tested first.</span>
              </h2>
            </Reveal>
            <p className="mt-6 max-w-md text-base leading-relaxed text-grey">
              One visit tells us hardness, TDS and turbidity at your inlet —
              and tells you whether you need a system at all.
            </p>
          </div>

          <div className="flex flex-col justify-end gap-4 md:col-span-4 md:col-start-9">
            <a
              href={telLink()}
              className="link-draw font-mono text-2xl text-paper md:text-3xl"
            >
              {business.phoneDisplay}
            </a>
            <OpenStatus />
            <a
              href={waLink(
                "Hi, I'd like to book a water test / enquire about your products."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent mt-2"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>

        {/* Directory */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-12">
          <div className="col-span-2 md:col-span-3">
            <p className="label-mono text-grey">The company</p>
            <p className="mt-4 text-base font-medium text-paper">
              {business.legalName}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-grey">
              Water softening, filtration and pumping systems — supplied and
              installed across {business.city} since {business.establishedYear}.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-grey">
              {business.addressLine2}
            </p>
            <dl className="label-mono mt-5 space-y-1.5 text-grey">
              <div>GST {business.gst}</div>
              <div>
                <a href={mailLink()} className="link-draw hover:text-paper">
                  {business.email}
                </a>
              </div>
              <div>IndiaMART verified supplier</div>
            </dl>
          </div>

          <div className="md:col-span-3">
            <p className="label-mono text-grey">Products</p>
            <ul className="mt-4 space-y-2.5">
              {products.slice(0, half).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/#product-${p.slug}`}
                    className="link-draw text-sm text-paper/85 hover:text-paper"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label-mono text-grey md:opacity-0" aria-hidden="true">
              More
            </p>
            <ul className="mt-4 space-y-2.5">
              {products.slice(half).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/#product-${p.slug}`}
                    className="link-draw text-sm text-paper/85 hover:text-paper"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 md:col-start-11">
            <p className="label-mono text-grey">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#gallery" className="link-draw text-paper/85 hover:text-paper">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/#about" className="link-draw text-paper/85 hover:text-paper">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="link-draw text-paper/85 hover:text-paper">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={business.indiamartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw text-paper/85 hover:text-paper"
                >
                  IndiaMART ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon */}
        <div className="flex flex-col gap-3 border-t border-rule py-6 md:flex-row md:items-center md:justify-between">
          <p className="label-mono text-grey">
            © {new Date().getFullYear()} {business.legalName}
          </p>
          <p className="label-mono text-grey">
            {business.city}, Karnataka, India
          </p>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge. */}
      <div
        aria-hidden="true"
        className="container-grid relative z-0 select-none pt-2"
      >
        <span className="block translate-y-[18%] text-[19vw] font-semibold leading-[0.75] tracking-[-0.055em] text-paper/[0.055]">
          TGMC
        </span>
      </div>
    </footer>
  );
}
