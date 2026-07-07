"use client";

import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/constants/i18n";

// Translate-in-place: renders the current locale's string for `k`.
// Usable inside Server Components (it's a Client Component child), so data-
// fetching server sections can still show translated text.
export function T({ k }: { k: MessageKey }) {
  const { t } = useI18n();
  return <>{t(k)}</>;
}
