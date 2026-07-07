import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { PlansExplorer } from "@/components/sections/PlansExplorer";
import { MaturityCalculator } from "@/components/forms/MaturityCalculator";
import { ContactCta } from "@/components/sections/ContactCta";
import { T } from "@/components/common/T";
import { getPlans } from "@/services/plans.service";

export const metadata: Metadata = {
  title: "Savings Plans",
  description:
    "Explore our RD and Term savings plans and estimate your maturity with our calculator.",
};

export default async function PlansPage() {
  const plans = await getPlans();
  return (
    <main>
      <PageHeader
        eyebrow={<T k="ph.plans.eyebrow" />}
        title={<T k="ph.plans.title" />}
        description={<T k="ph.plans.desc" />}
      />

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">Available plans</h2>
          <PlansExplorer plans={plans} />
        </div>
      </section>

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

      <ContactCta />
    </main>
  );
}
