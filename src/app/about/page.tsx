import type { Metadata } from "next";
import { Award, HeartHandshake, Landmark, Lock, ShieldCheck, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { MissionVisionGoal } from "@/components/sections/MissionVisionGoal";
import { ContactCta } from "@/components/sections/ContactCta";
import { T } from "@/components/common/T";
import { SITE } from "@/constants/site";
import type { MessageKey } from "@/constants/i18n";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Aaradhana Bachat — our story, why members choose us, and the values behind our structured savings plans.",
};

const REASONS: { icon: typeof ShieldCheck; titleKey: MessageKey; descKey: MessageKey }[] = [
  { icon: ShieldCheck, titleKey: "about.r1t", descKey: "about.r1d" },
  { icon: HeartHandshake, titleKey: "about.r2t", descKey: "about.r2d" },
  { icon: TrendingUp, titleKey: "about.r3t", descKey: "about.r3d" },
  { icon: Landmark, titleKey: "about.r4t", descKey: "about.r4d" },
];

const TRUST_INDICATORS: { icon: typeof Lock; labelKey: MessageKey }[] = [
  { icon: Lock, labelKey: "about.ti1" },
  { icon: Award, labelKey: "about.ti2" },
  { icon: ShieldCheck, labelKey: "about.ti3" },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.about.eyebrow" />}
        title={<T k="ph.about.title" />}
        description={<T k="ph.about.desc" />}
      />

      {/* Company introduction */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="badge">
              <T k="about.eyebrow" />
            </span>
            <h2 className="mt-4">
              <T k="about.introTitle" />
            </h2>
            <div className="mt-4 space-y-4 text-slate-600">
              <p>
                {SITE.name} <T k="about.introP1" />
              </p>
              <p>
                <T k="about.introP2" />
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {TRUST_INDICATORS.map((item) => (
              <div key={item.labelKey} className="card text-center">
                <span className="bg-primary-50 text-primary-800 mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="text-primary-900 mt-3 text-sm font-medium">
                  <T k={item.labelKey} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2>
              <T k="about.whyTitle" />
            </h2>
            <p className="mt-3 text-slate-600">
              <T k="about.whyDesc" />
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <div key={reason.titleKey} className="card flex gap-4">
                <span className="bg-accent-50 text-accent-600 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                  <reason.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg">
                    <T k={reason.titleKey} />
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <T k={reason.descKey} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Goal (reused) */}
      <MissionVisionGoal />

      <ContactCta />
    </main>
  );
}
