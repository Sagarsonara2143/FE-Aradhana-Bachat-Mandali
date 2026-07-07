import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlanCard } from "@/components/cards/PlanCard";
import { Reveal } from "@/components/common/Reveal";
import { T } from "@/components/common/T";
import { getPlans } from "@/services/plans.service";

export async function PlansPreview() {
  const plans = await getPlans();
  return (
    <section className="section section-alt">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              <T k="plans.eyebrow" />
            </span>
            <h2 className="mt-4">
              <T k="plans.title" />
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              <T k="plans.desc" />
            </p>
          </div>
          <Link
            href="/plans"
            className="group text-primary-800 hover:text-accent-600 inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            <T k="btn.viewAllPlans" />
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
          {plans.map((plan, index) => (
            <Reveal key={plan.slug} delay={index * 80} className="h-full">
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
