import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
};

// Shared premium page header used across interior pages.
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-primary-950 text-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(70% 80% at 12% 10%, rgba(79,122,168,0.28), transparent 55%), radial-gradient(60% 70% at 92% 0%, rgba(222,165,46,0.18), transparent 50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="texture-grain pointer-events-none absolute inset-0 opacity-[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(80% 100% at 30% 0%, black, transparent)",
        }}
      />
      <div className="container-page relative py-20 md:py-24">
        {eyebrow && (
          <span className="eyebrow text-accent-300">
            <span className="eyebrow-line" />
            {eyebrow}
          </span>
        )}
        <h1 className="text-cream mt-5 max-w-3xl">{title}</h1>
        {description && (
          <p className="text-primary-100 mt-5 max-w-2xl text-lg leading-relaxed">{description}</p>
        )}
      </div>
      <div
        aria-hidden="true"
        className="to-cream pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent"
      />
    </section>
  );
}
