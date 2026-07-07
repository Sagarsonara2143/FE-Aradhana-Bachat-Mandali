"use client";

import { Compass, Eye, Target } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/constants/i18n";

const CARDS: { icon: typeof Target; label: string; titleKey: MessageKey; descKey: MessageKey }[] = [
  { icon: Target, label: "01", titleKey: "mvg.mt", descKey: "mvg.md" },
  { icon: Eye, label: "02", titleKey: "mvg.vt", descKey: "mvg.vd" },
  { icon: Compass, label: "03", titleKey: "mvg.gt", descKey: "mvg.gd" },
];

export function MissionVisionGoal() {
  const { t } = useI18n();
  return (
    <section className="section section-alt">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("mvg.eyebrow")}
          title={t("mvg.title")}
          description={t("mvg.desc")}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CARDS.map((card, index) => (
            <Reveal key={card.titleKey} delay={index * 90} className="h-full">
              <div className="card group flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="bg-accent-50 text-accent-600 ring-accent-500/15 flex h-14 w-14 items-center justify-center rounded-full ring-1">
                    <card.icon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-display text-primary-100 group-hover:text-accent-200 text-4xl font-semibold tabular-nums transition-colors">
                    {card.label}
                  </span>
                </div>
                <h3 className="mt-6 text-xl">{t(card.titleKey)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(card.descKey)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
