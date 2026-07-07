"use client";

import { useLocalize } from "@/lib/useLocalize";
import type { Localized } from "@/lib/localize";

// Renders a single Localized string for the current locale. Usable inside
// Server Components (Client Component child), e.g. page headers over data.
export function L({ value }: { value: Localized<string> }) {
  const localize = useLocalize();
  return <>{localize(value)}</>;
}
