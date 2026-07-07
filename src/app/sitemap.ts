import type { MetadataRoute } from "next";
import { getPlans } from "@/services/plans.service";
import { getEvents } from "@/services/events.service";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aradhanabachat.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/plans",
    "/legal",
    "/gallery",
    "/videos",
    "/events",
    "/contact",
    "/login",
  ].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const }));

  const [plans, events] = await Promise.all([getPlans(), getEvents()]);

  const planRoutes = plans.map((plan) => ({
    url: `${siteUrl}/plans/${plan.slug}`,
    changeFrequency: "monthly" as const,
  }));

  const eventRoutes = events.map((event) => ({
    url: `${siteUrl}/events/${event.slug}`,
    changeFrequency: "weekly" as const,
  }));

  return [...staticRoutes, ...planRoutes, ...eventRoutes];
}
