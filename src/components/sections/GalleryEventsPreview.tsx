import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { T } from "@/components/common/T";
import { L } from "@/components/common/L";
import { GalleryPreviewTile } from "@/components/cards/GalleryPreviewTile";
import { getGalleryImages } from "@/services/gallery.service";
import { getEvents } from "@/services/events.service";
import { formatDate } from "@/utils/format";

// Data comes from the service layer (API when configured, mock otherwise).
// The layout degrades gracefully when either list is empty.
export async function GalleryEventsPreview() {
  const [allImages, allEvents] = await Promise.all([getGalleryImages(), getEvents()]);
  const images = allImages.slice(0, 4);
  const events = allEvents.slice(0, 3);

  if (images.length === 0 && events.length === 0) return null;

  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        {images.length > 0 && (
          <div>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl">
                <T k="home.galleryTitle" />
              </h2>
              <Link
                href="/gallery"
                className="text-primary-800 hover:text-accent-600 inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                <T k="btn.viewGallery" />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {images.map((image) => (
                <GalleryPreviewTile key={image.id} image={image} />
              ))}
            </div>
          </div>
        )}

        {events.length > 0 && (
          <div>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl">
                <T k="home.eventsTitle" />
              </h2>
              <Link
                href="/events"
                className="text-primary-800 hover:text-accent-600 inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                <T k="btn.allEvents" />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-6 space-y-4">
              {events.map((event) => (
                <li key={event.slug}>
                  <Link
                    href={`/events/${event.slug}`}
                    className="card hover:border-accent-200 flex flex-col gap-1"
                  >
                    <span className="text-accent-600 flex items-center gap-1.5 text-xs font-medium">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatDate(event.date)}
                    </span>
                    <span className="font-display text-primary-900 text-lg font-semibold">
                      <L value={event.title} />
                    </span>
                    <span className="line-clamp-2 text-sm text-slate-600">
                      <L value={event.excerpt} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
