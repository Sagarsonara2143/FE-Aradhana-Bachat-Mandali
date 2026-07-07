"use client";

import { useCallback } from "react";
import { useI18n } from "@/lib/i18n";
import { pick, type Localized } from "@/lib/localize";

// Client hook: returns a function that resolves a Localized value for the
// current locale.
export function useLocalize() {
  const { locale } = useI18n();
  return useCallback(<T>(value: Localized<T>) => pick(value, locale), [locale]);
}
