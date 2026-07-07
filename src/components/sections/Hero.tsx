"use client";

import Link from "next/link";
import { ArrowRight, Calculator, PhoneCall, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/constants/i18n";

const STATS: { icon: typeof ShieldCheck; valueKey: MessageKey; labelKey: MessageKey }[] = [
  { icon: ShieldCheck, valueKey: "hero.stat1v", labelKey: "hero.stat1" },
  { icon: Users, valueKey: "hero.stat2v", labelKey: "hero.stat2" },
  { icon: TrendingUp, valueKey: "hero.stat3v", labelKey: "hero.stat3" },
];

const TRUST: MessageKey[] = ["hero.trust1", "hero.trust2", "hero.trust3"];

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="bg-primary-950 text-cream relative overflow-hidden">
      {/* Layered depth: mesh gradient + fine grain + gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(80% 60% at 15% 10%, rgba(79,122,168,0.30), transparent 55%), radial-gradient(70% 70% at 95% 0%, rgba(222,165,46,0.20), transparent 50%), radial-gradient(60% 80% at 60% 120%, rgba(19,37,61,0.9), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="texture-grain pointer-events-none absolute inset-0 opacity-[0.15]"
      />
      {/* Fine grid lines for a structured, financial feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(70% 70% at 50% 30%, black, transparent)",
        }}
      />

      <div className="container-page relative grid gap-14 py-24 md:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <span className="eyebrow text-accent-300">
            <span className="eyebrow-line" />
            {t("hero.eyebrow")}
          </span>

          <h1 className="text-cream mt-6 text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl">
            {t("hero.titleA")}
            <br />
            <em>{t("hero.titleEm")}</em>
          </h1>

          <p className="text-primary-100 mt-6 max-w-lg text-lg leading-relaxed">{t("hero.lead")}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/plans" className="btn-accent">
              {t("btn.explorePlans")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/plans#calculator"
              className="btn border-cream/25 text-cream hover:bg-cream/10 border"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              {t("btn.calculateMaturity")}
            </Link>
            <Link
              href="/contact"
              className="text-cream/80 hover:text-cream inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold transition-colors"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {t("btn.contactUsShort")}
            </Link>
          </div>

          {/* Trust strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6">
            {TRUST.map((key) => (
              <span key={key} className="text-primary-200 flex items-center gap-2 text-sm">
                <span className="bg-accent-400 h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                {t(key)}
              </span>
            ))}
          </div>
        </div>

        {/* Signature stat panel — layered, glassy, gold-ruled */}
        <div className="relative">
          <div
            className="bg-accent-500/10 absolute -inset-4 -z-10 rounded-[2rem] blur-2xl"
            aria-hidden="true"
          />
          <div className="shadow-lift rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-display text-cream text-xl font-semibold">
                {t("hero.panelTitle")}
              </p>
              <span className="badge bg-accent-500/15 text-accent-200 ring-accent-400/20">
                {t("hero.badgeTrusted")}
              </span>
            </div>
            <div className="rule-gold mt-6" />
            <ul className="mt-6 space-y-5">
              {STATS.map((stat) => (
                <li key={stat.labelKey} className="flex items-center gap-4">
                  <span className="text-accent-300 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
                    <stat.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-cream text-2xl font-semibold">
                      {t(stat.valueKey)}
                    </p>
                    <p className="text-primary-200 text-sm">{t(stat.labelKey)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Soft transition into the page background */}
      <div
        aria-hidden="true"
        className="to-cream pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent"
      />
    </section>
  );
}
