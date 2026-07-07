import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { getGalleryImages } from "@/services/gallery.service";
import { T } from "@/components/common/T";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from our events, workshops, and community activities.",
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.gallery.eyebrow" />}
        title={<T k="ph.gallery.title" />}
        description={<T k="ph.gallery.desc" />}
      />

      <section className="section">
        <div className="container-page">
          <GalleryGrid images={images} />
        </div>
      </section>
    </main>
  );
}
