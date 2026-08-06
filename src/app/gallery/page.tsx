import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import PhotoGallery from "@/components/PhotoGallery";
import { photoGroups, photoCategories, photoCount } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    `Browse all ${photoCount} product photos from The General Materials Corporation — water softeners, RO systems, sand filters, heat pumps, pumps and safety nets, as installed across Bengaluru.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <section className="border-b border-rule">
      <div className="container-grid py-16 md:py-24">
        <Reveal variant="mask">
          <Link
            href="/"
            className="link-draw label-mono text-grey hover:text-ink"
          >
            ← Back home
          </Link>
        </Reveal>

        <SplitText
          as="h1"
          immediate
          delay={0.1}
          text="Every product, in real photos."
          accent="real photos."
          className="display-lg mt-6 max-w-2xl text-ink"
        />

        <Reveal delayMs={260}>
          <p className="lede mt-6 max-w-xl text-grey">
            {photoCount} photos across {photoCategories.length} categories —
            straight from our IndiaMART listings. Filter by category, tap
            any photo to zoom, and enquire directly on WhatsApp.
          </p>
        </Reveal>

        <div className="mt-14">
          <PhotoGallery groups={photoGroups} categories={photoCategories} />
        </div>
      </div>
    </section>
  );
}
