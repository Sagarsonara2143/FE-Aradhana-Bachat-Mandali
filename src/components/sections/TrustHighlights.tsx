"use client";

import { FileCheck2, HandCoins, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/constants/i18n";

const HIGHLIGHTS: { icon: typeof ShieldCheck; titleKey: MessageKey; descKey: MessageKey }[] = [
  { icon: ShieldCheck, titleKey: "trust.c1t", descKey: "trust.c1d" },
  { icon: Users, titleKey: "trust.c2t", descKey: "trust.c2d" },
  { icon: FileCheck2, titleKey: "trust.c3t", descKey: "trust.c3d" },
  { icon: HandCoins, titleKey: "trust.c4t", descKey: "trust.c4d" },
];

export function TrustHighlights() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("trust.eyebrow")}
          title={t("trust.title")}
          description={t("trust.desc")}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => (
            <Reveal key={item.titleKey} delay={index * 80}>
              <div className="card group h-full overflow-hidden">
                <span
                  aria-hidden="true"
                  className="bg-accent-500 absolute inset-x-0 top-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"
                />
                <item.icon
                  className="text-accent-500 h-8 w-8"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-lg">{t(item.titleKey)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(item.descKey)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
