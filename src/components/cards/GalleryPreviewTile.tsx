"use client";

import { useLocalize } from "@/lib/useLocalize";
import type { GalleryImage } from "@/types";

export function GalleryPreviewTile({ image }: { image: GalleryImage }) {
  const l = useLocalize();
  return (
    <div
      role="img"
      aria-label={l(image.title)}
      className="border-primary-100 aspect-[4/3] overflow-hidden rounded-2xl border bg-cover bg-center"
      style={{ backgroundImage: `url("${image.src}")` }}
    />
  );
}
