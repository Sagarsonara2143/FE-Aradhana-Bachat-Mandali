"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { PlanCard } from "@/components/cards/PlanCard";
import { useI18n } from "@/lib/i18n";
import type { Plan, PlanType } from "@/types";

type Filter = "All" | PlanType;

export function PlansExplorer({ plans }: { plans: Plan[] }) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>("All");

  const filters = useMemo<Filter[]>(() => {
    const types = Array.from(new Set(plans.map((p) => p.type)));
    return ["All", ...types];
  }, [plans]);

  const visible = filter === "All" ? plans : plans.filter((p) => p.type === filter);

  if (plans.length === 0) {
    return (
      <div className="card text-center text-slate-600">
        <p>No plans are available right now. Please check back soon or contact our team.</p>
      </div>
    );
  }

  return (
    <div>
      {filters.length > 2 && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter plans by type">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={clsx(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                filter === f
                  ? "bg-primary-800 text-cream"
                  : "border-primary-100 text-primary-800 hover:bg-primary-50 border",
              )}
            >
              {f === "All" ? t("btn.allPlans") : f}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
        {visible.map((plan) => (
          <PlanCard key={plan.slug} plan={plan} />
        ))}
      </div>
    </div>
  );
}
