"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { T } from "@/components/common/T";
import { useLocalize } from "@/lib/useLocalize";
import { formatDate } from "@/utils/format";
import type { EventItem } from "@/types";

export function EventCard({ event }: { event: EventItem }) {
  const l = useLocalize();
  const title = l(event.title);
  return (
    <article className="card flex flex-col">
      {event.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={event.image}
          alt={title}
          className="mb-4 aspect-video w-full rounded-xl object-cover"
        />
      )}
      <span className="text-accent-600 flex items-center gap-1.5 text-xs font-medium">
        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
        {formatDate(event.date)}
      </span>
      <h3 className="mt-2 text-xl">{title}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-slate-600">{l(event.excerpt)}</p>
      <Link
        href={`/events/${event.slug}`}
        className="text-primary-800 hover:text-accent-600 mt-4 inline-flex items-center gap-1.5 text-sm font-semibold"
      >
        <T k="btn.readMore" />
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
