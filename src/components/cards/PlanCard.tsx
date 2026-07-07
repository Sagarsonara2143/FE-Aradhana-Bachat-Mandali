"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { T } from "@/components/common/T";
import { useLocalize } from "@/lib/useLocalize";
import type { Plan } from "@/types";

export function PlanCard({ plan }: { plan: Plan }) {
  const l = useLocalize();
  return (
    <div className="card group flex h-full flex-col overflow-hidden">
      <span
        aria-hidden="true"
        className="bg-accent-500 absolute inset-x-0 top-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"
      />
      <span className="badge self-start">{l(plan.tagline)}</span>
      <h3 className="mt-4 text-2xl">{plan.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{l(plan.shortDescription)}</p>

      <ul className="mt-4 space-y-2">
        {l(plan.benefits).map((benefit) => (
          <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
            <CheckCircle2 className="text-success mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/plans/${plan.slug}`}
        className="text-primary-800 hover:text-accent-600 mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold"
      >
        <T k="btn.viewDetails" />
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
