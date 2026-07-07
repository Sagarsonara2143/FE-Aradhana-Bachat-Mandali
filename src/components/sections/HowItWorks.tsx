"use client";

import { ClipboardList, LineChart, PiggyBank, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/constants/i18n";

const STEPS: { icon: typeof ClipboardList; titleKey: MessageKey; descKey: MessageKey }[] = [
  { icon: ClipboardList, titleKey: "how.s1t", descKey: "how.s1d" },
  { icon: Wallet, titleKey: "how.s2t", descKey: "how.s2d" },
  { icon: PiggyBank, titleKey: "how.s3t", descKey: "how.s3d" },
  { icon: LineChart, titleKey: "how.s4t", descKey: "how.s4d" },
];

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("how.eyebrow")}
          title={t("how.title")}
          description={t("how.desc")}
        />

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.titleKey} delay={index * 90}>
              <div className="group relative">
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="from-accent-300/60 absolute top-6 left-[calc(50%+2.5rem)] hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r to-transparent lg:block"
                  />
                )}
                <div className="flex items-center gap-4">
                  <span className="font-display text-accent-400/70 group-hover:text-accent-500 text-5xl font-semibold tabular-nums transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="bg-primary-50 text-primary-800 ring-primary-100 flex h-11 w-11 items-center justify-center rounded-xl ring-1">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg">{t(step.titleKey)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(step.descKey)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
