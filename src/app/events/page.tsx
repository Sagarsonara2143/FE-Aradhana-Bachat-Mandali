import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { EventCard } from "@/components/cards/EventCard";
import { getEvents } from "@/services/events.service";
import { T } from "@/components/common/T";

export const metadata: Metadata = {
  title: "Events & News",
  description: "Latest events, meetings, and news from the Aradhana Bachat community.",
};

export default async function EventsPage() {
  // Service returns events sorted latest-first.
  const events = await getEvents();

  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.events.eyebrow" />}
        title={<T k="ph.events.title" />}
        description={<T k="ph.events.desc" />}
      />

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">Events</h2>
          {events.length === 0 ? (
            <EmptyState
              title={<T k="empty.title" />}
              icon={<CalendarDays className="h-7 w-7" aria-hidden="true" />}
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
