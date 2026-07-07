"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function ContactCta() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="container-page">
        <div className="bg-primary-950 text-cream shadow-lift relative overflow-hidden rounded-[2rem] px-6 py-16 text-center md:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(60% 80% at 12% 20%, rgba(222,165,46,0.22), transparent 55%), radial-gradient(70% 90% at 90% 30%, rgba(79,122,168,0.28), transparent 55%)",
            }}
          />
          <div
            aria-hidden="true"
            className="texture-grain pointer-events-none absolute inset-0 opacity-[0.12]"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow text-accent-300 justify-center">
              <span className="eyebrow-line" />
              {t("cta.eyebrow")}
            </span>
            <h2 className="text-cream mt-5">{t("cta.title")}</h2>
            <p className="text-primary-100 mt-4 text-lg leading-relaxed">{t("cta.desc")}</p>
            <Link href="/contact" className="btn-accent mt-8">
              {t("btn.contactUs")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
