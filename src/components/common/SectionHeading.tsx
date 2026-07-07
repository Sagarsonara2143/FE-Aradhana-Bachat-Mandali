import type { ReactNode } from "react";
import clsx from "clsx";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

// Shared editorial heading block: gold hairline eyebrow + display title + lead.
// `title` accepts JSX so callers can add <em> for italic-serif emphasis.
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div
      className={clsx(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow && (
        <span
          className={clsx(
            "eyebrow",
            align === "center" && "justify-center",
            light && "text-accent-300",
          )}
        >
          <span className="eyebrow-line" />
          {eyebrow}
        </span>
      )}
      <h2 className={clsx("mt-4", light && "text-cream")}>{title}</h2>
      {description && (
        <p
          className={clsx(
            "mt-4 text-lg leading-relaxed",
            light ? "text-primary-100" : "text-slate-600",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
