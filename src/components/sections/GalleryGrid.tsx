"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import clsx from "clsx";
import { EmptyState } from "@/components/common/EmptyState";
import { useI18n } from "@/lib/i18n";
import { useLocalize } from "@/lib/useLocalize";
import type { GalleryImage } from "@/types";

const PAGE_SIZE = 6;

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const { t } = useI18n();
  const l = useLocalize();
  const [filter, setFilter] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const set = Array.from(
      new Set(images.map((img) => (img.category ? l(img.category) : "")).filter(Boolean)),
    );
    return ["All", ...set];
  }, [images, l]);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? images
        : images.filter((img) => img.category && l(img.category) === filter),
    [images, filter, l],
  );

  const visible = filtered.slice(0, visibleCount);
  const active = activeIndex !== null ? filtered[activeIndex] : null;
  const activeTitle = active ? l(active.title) : "";

  // Close lightbox on Escape.
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  if (images.length === 0) {
    return <EmptyState title={t("empty.title")} />;
  }

  return (
    <div>
      {categories.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => {
                setFilter(cat);
                setVisibleCount(PAGE_SIZE);
              }}
              className={clsx(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                filter === cat
                  ? "bg-primary-800 text-cream"
                  : "border-primary-100 text-primary-800 hover:bg-primary-50 border",
              )}
            >
              {cat === "All" ? t("filter.all") : cat}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {visible.map((image, index) => {
          const title = l(image.title);
          return (
            <li key={image.id}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group border-primary-100 relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border"
                aria-label={title}
              >
                <Image
                  src={image.src}
                  alt={title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="from-primary-900/80 text-cream absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-3 text-left text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100">
                  {title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {visibleCount < filtered.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="btn-outline"
          >
            {t("btn.loadMore")}
          </button>
        </div>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeTitle}
          className="bg-primary-900/90 fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="text-cream absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            onClick={() => setActiveIndex(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <figure className="max-h-[85vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={active.src}
              alt={activeTitle}
              width={active.width}
              height={active.height}
              unoptimized
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="text-cream mt-3 text-center text-sm">{activeTitle}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
