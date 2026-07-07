"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calculator, Info } from "lucide-react";
import { calculateMaturity, formatCurrency, type MaturityResult } from "@/lib/calculator";
import { CountUp } from "@/components/common/CountUp";
import { RD_TENURES } from "@/constants/plans";
import { useI18n } from "@/lib/i18n";

const RATE_BY_YEARS = new Map<number, number>(RD_TENURES.map((tier) => [tier.years, tier.rate]));

type FormValues = { deposit: number; tenureYears: number };

const fieldClass =
  "mt-1 w-full rounded-xl border border-primary-100 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200";

export function MaturityCalculator() {
  const { t } = useI18n();
  const [result, setResult] = useState<MaturityResult | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        deposit: z.number({ error: t("val.amount") }).positive(t("val.amountPos")),
        tenureYears: z.number(),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { deposit: 2000, tenureYears: 10 },
  });

  const selectedYears = Number(watch("tenureYears"));
  const currentRate = RATE_BY_YEARS.get(selectedYears) ?? 0;

  const onSubmit = (values: FormValues) => {
    const rate = RATE_BY_YEARS.get(values.tenureYears) ?? 0;
    setResult(
      calculateMaturity({
        deposit: values.deposit,
        months: values.tenureYears * 12,
        annualRate: rate,
      }),
    );
  };

  const resultRows = useMemo(
    () =>
      result
        ? [
            { label: t("calc.totalDeposit"), value: result.totalDeposit },
            { label: t("calc.maturity"), value: result.maturityAmount },
            { label: t("calc.benefit"), value: result.estimatedBenefit },
          ]
        : [],
    [result, t],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={handleSubmit(onSubmit)} className="card" noValidate>
        <div className="flex items-center gap-2">
          <span className="bg-primary-800 text-cream flex h-10 w-10 items-center justify-center rounded-xl">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="text-xl">{t("calc.title")}</h3>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="deposit" className="text-primary-900 text-sm font-medium">
              {t("calc.deposit")}
            </label>
            <input
              id="deposit"
              type="number"
              inputMode="numeric"
              min={1}
              className={fieldClass}
              {...register("deposit", { valueAsNumber: true })}
            />
            {errors.deposit && <p className="text-error mt-1 text-xs">{errors.deposit.message}</p>}
          </div>

          <div>
            <label htmlFor="tenureYears" className="text-primary-900 text-sm font-medium">
              {t("calc.tenure")}
            </label>
            <select
              id="tenureYears"
              className={fieldClass}
              {...register("tenureYears", { valueAsNumber: true })}
            >
              {RD_TENURES.map((tier) => (
                <option key={tier.years} value={tier.years}>
                  {tier.years} {t("calc.years")} ({tier.rate}%)
                </option>
              ))}
            </select>
          </div>

          <div className="bg-primary-50 flex items-center justify-between rounded-xl px-4 py-2.5 text-sm">
            <span className="text-primary-900 font-medium">{t("calc.rate")}</span>
            <span className="font-display text-accent-600 text-lg font-semibold">
              {currentRate}%
            </span>
          </div>

          <button type="submit" className="btn-primary w-full">
            {t("calc.calculate")}
          </button>
        </div>
      </form>

      <div className="card bg-primary-900 text-cream flex flex-col">
        <h3 className="text-cream text-xl">{t("calc.resultTitle")}</h3>
        {result ? (
          <dl className="mt-5 space-y-4">
            {resultRows.map((row, index) => (
              <div
                key={row.label}
                className={
                  index === 1
                    ? "bg-primary-800/70 rounded-xl p-4"
                    : "border-primary-800 flex items-center justify-between border-b pb-4"
                }
              >
                <dt className="text-primary-100 text-sm">{row.label}</dt>
                <dd
                  className={
                    index === 1
                      ? "font-display text-accent-400 mt-1 text-2xl font-semibold"
                      : "text-cream font-semibold"
                  }
                >
                  <CountUp value={row.value} format={formatCurrency} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-primary-100 mt-5 text-sm">{t("calc.empty")}</p>
        )}

        <p className="text-primary-200 mt-auto flex items-start gap-2 pt-6 text-xs">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t("calc.disclaimer")}</span>
        </p>
      </div>
    </div>
  );
}
