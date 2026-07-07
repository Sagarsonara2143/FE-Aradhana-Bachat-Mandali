"use client";

import { useLocalize } from "@/lib/useLocalize";
import type { Localized } from "@/lib/localize";

export function EventParagraphs({
  content,
  fallback,
}: {
  content?: Localized<string[]>;
  fallback: Localized<string>;
}) {
  const l = useLocalize();
  const paragraphs = content ? l(content) : [l(fallback)];
  return (
    <div className="mt-6 space-y-4 text-slate-600">
      {paragraphs.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
}
