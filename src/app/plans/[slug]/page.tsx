import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { PlanContent } from "@/components/sections/PlanContent";
import { MaturityCalculator } from "@/components/forms/MaturityCalculator";
import { T } from "@/components/common/T";
import { L } from "@/components/common/L";
import { getPlan, getPlans } from "@/services/plans.service";
import { pick } from "@/lib/localize";
import { DEFAULT_LOCALE } from "@/constants/i18n";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const plans = await getPlans();
  return plans.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const plan = await getPlan(slug);
  if (!plan) return { title: "Plan not found" };
  return {
    title: plan.name,
    description: pick(plan.shortDescription, DEFAULT_LOCALE),
  };
}

export default async function PlanDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const plan = await getPlan(slug);

  if (!plan) notFound();

  return (
    <main>
      <PageHeader
        eyebrow={<L value={plan.tagline} />}
        title={plan.name}
        description={<L value={plan.shortDescription} />}
      />

      <section className="section">
        <div className="container-page">
          <Link
            href="/plans"
            className="text-primary-800 hover:text-accent-600 inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <T k="btn.allPlans" />
          </Link>

          <PlanContent plan={plan} />
        </div>
      </section>

      {/* RD maturity calculator (RD is the recurring-deposit plan) */}
      {plan.type === "RD" && (
        <section id="calculator" className="section section-alt scroll-mt-24">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <h2>
                <T k="calc.heading" />
              </h2>
              <p className="mt-3 text-slate-600">
                <T k="calc.subheading" />
              </p>
            </div>
            <div className="mt-10">
              <MaturityCalculator />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
