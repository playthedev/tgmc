import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PhotoGallery from "@/components/PhotoGallery";
import { photoGroups, photoCategories, photoCount } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo Gallery — Products We Stock & Install",
  description:
    "Browse real product photos from our IndiaMART catalog — water softeners, RO systems, heat pumps, solar water heaters, pumps, coolers and safety nets — supplied and installed across Bengaluru by TGMC.",
  alternates: { canonical: "/photos" },
};

export default function PhotosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Photo gallery"
        title={`${photoCount} real product photos across ${photoGroups.length} listings — filter by category, tap to enlarge.`}
        accent={`${photoGroups.length} listings`}
        lede="Every image here is pulled straight from our IndiaMART catalog — the same models we quote, supply and install. See something you need? Enquire straight from the photo."
      />

      <section>
        <div className="container-grid py-16 md:py-24">
          <PhotoGallery groups={photoGroups} categories={photoCategories} />
        </div>
      </section>
    </>
  );
}
