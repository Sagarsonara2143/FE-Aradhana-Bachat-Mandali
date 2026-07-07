"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { DataTable } from "@/components/common/DataTable";
import { useI18n } from "@/lib/i18n";
import { useLocalize } from "@/lib/useLocalize";
import type { Plan } from "@/types";

// Localized plan detail body (overview, benefits, table, eligibility, notes, CTA).
export function PlanContent({ plan }: { plan: Plan }) {
  const { t } = useI18n();
  const l = useLocalize();

  const eligibility = plan.eligibility ? l(plan.eligibility) : [];
  const notes = plan.notes ? l(plan.notes) : [];

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-3">
      <div className="min-w-0 lg:col-span-2">
        {plan.overview && (
          <div>
            <h2 className="text-3xl">{t("plan.overview")}</h2>
            <p className="mt-4 text-slate-600">{l(plan.overview)}</p>
          </div>
        )}

        <div className="mt-10">
          <h3 className="text-xl">{t("plan.benefits")}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {l(plan.benefits).map((benefit) => (
              <li
                key={benefit}
                className="border-primary-100 flex items-start gap-2 rounded-xl border bg-white p-4 text-sm text-slate-700"
              >
                <CheckCircle2 className="text-success mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {plan.table && (
          <div className="mt-10">
            <DataTable table={plan.table} />
          </div>
        )}
      </div>

      <aside className="lg:col-span-1">
        <div className="card">
          {eligibility.length > 0 && (
            <>
              <h3 className="text-lg">{t("plan.eligibility")}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="bg-accent-500 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {notes.length > 0 && (
            <div className="bg-cream-100 mt-6 rounded-xl p-4">
              <p className="text-primary-900 flex items-center gap-1.5 text-sm font-semibold">
                <Info className="h-4 w-4" aria-hidden="true" />
                {t("plan.goodToKnow")}
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          <Link href="/contact" className="btn-primary mt-6 w-full">
            {t("btn.contactToApply")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
