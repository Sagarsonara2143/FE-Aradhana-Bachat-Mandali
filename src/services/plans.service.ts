import { apiClient, withFallback } from "@/services/apiClient";
import { PLANS, getPlanBySlug } from "@/constants/plans";
import type { Plan } from "@/types";

export async function getPlans(): Promise<Plan[]> {
  return withFallback(
    async () => (await apiClient.get<Plan[]>("/plans")).data,
    () => PLANS,
  );
}

export async function getPlan(slug: string): Promise<Plan | undefined> {
  return withFallback(
    async () => (await apiClient.get<Plan>(`/plans/${slug}`)).data,
    () => getPlanBySlug(slug),
  );
}
