import { apiClient, withFallback } from "@/services/apiClient";
import { MOCK_EVENTS, getEventBySlug } from "@/lib/mock/events";
import type { EventItem } from "@/types";

export async function getEvents(): Promise<EventItem[]> {
  const events = await withFallback(
    async () => (await apiClient.get<EventItem[]>("/events")).data,
    () => MOCK_EVENTS,
  );
  // Always return latest first.
  return [...events].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getEvent(slug: string): Promise<EventItem | undefined> {
  return withFallback(
    async () => (await apiClient.get<EventItem>(`/events/${slug}`)).data,
    () => getEventBySlug(slug),
  );
}
