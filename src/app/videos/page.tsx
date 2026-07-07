import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { VideoGallery } from "@/components/sections/VideoGallery";
import { getVideos } from "@/services/videos.service";
import { T } from "@/components/common/T";

export const metadata: Metadata = {
  title: "Videos",
  description: "Watch videos about our savings plans, member stories, and financial guidance.",
};

export default async function VideosPage() {
  const videos = await getVideos();

  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.videos.eyebrow" />}
        title={<T k="ph.videos.title" />}
        description={<T k="ph.videos.desc" />}
      />

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">Videos</h2>
          <VideoGallery videos={videos} />
        </div>
      </section>
    </main>
  );
}
