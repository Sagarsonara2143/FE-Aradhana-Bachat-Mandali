import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { EventParagraphs } from "@/components/sections/EventParagraphs";
import { formatDate } from "@/utils/format";
import { T } from "@/components/common/T";
import { L } from "@/components/common/L";
import { getEvent, getEvents } from "@/services/events.service";
import { pick } from "@/lib/localize";
import { DEFAULT_LOCALE } from "@/constants/i18n";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return { title: "Event not found" };
  return {
    title: pick(event.title, DEFAULT_LOCALE),
    description: pick(event.excerpt, DEFAULT_LOCALE),
  };
}

export default async function EventDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) notFound();

  return (
    <main>
      <PageHeader eyebrow={<T k="ph.events.eyebrow" />} title={<L value={event.title} />} />

      <section className="section">
        <div className="container-page max-w-3xl">
          <Link
            href="/events"
            className="text-primary-800 hover:text-accent-600 inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <T k="btn.backToEvents" />
          </Link>

          <p className="text-accent-600 mt-6 flex items-center gap-1.5 text-sm font-medium">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {formatDate(event.date)}
          </p>

          {event.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={event.image}
              alt={pick(event.title, DEFAULT_LOCALE)}
              className="mt-6 aspect-video w-full rounded-2xl object-cover"
            />
          )}

          <EventParagraphs content={event.content} fallback={event.excerpt} />
        </div>
      </section>
    </main>
  );
}
