"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { useI18n } from "@/lib/i18n";
import { useLocalize } from "@/lib/useLocalize";
import type { VideoItem } from "@/types";

function VideoCard({ video }: { video: VideoItem }) {
  const l = useLocalize();
  const [playing, setPlaying] = useState(false);
  const title = l(video.title);
  const embedSrc = video.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`
    : video.videoUrl;

  return (
    <div className="card overflow-hidden p-0">
      <div className="bg-primary-900 relative aspect-video w-full">
        {playing && embedSrc ? (
          video.youtubeId ? (
            <iframe
              src={embedSrc}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <video src={embedSrc} controls autoPlay className="absolute inset-0 h-full w-full">
              <track kind="captions" />
            </video>
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex items-center justify-center"
            aria-label={title}
            style={
              video.youtubeId
                ? {
                    backgroundImage: `url(https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
            }
          >
            <span className="bg-primary-900/30 group-hover:bg-primary-900/10 absolute inset-0 transition-colors" />
            <span className="bg-accent-500 text-primary-900 relative flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-transform group-hover:scale-110">
              <Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg">{title}</h3>
      </div>
    </div>
  );
}

export function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const { t } = useI18n();
  if (videos.length === 0) {
    return <EmptyState title={t("empty.title")} />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
