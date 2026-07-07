import { DEFAULT_LOCALE, type Locale } from "@/constants/i18n";

// A value that may be a single string/array or a per-locale record.
// Data authored as a plain value stays as-is; authored as { en, hi, gu } is
// selected by locale. Pure (no hooks) so it works in server metadata too.
export type Localized<T = string> = T | Partial<Record<Locale, T>>;

function isLocaleRecord<T>(value: Localized<T>): value is Partial<Record<Locale, T>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function pick<T>(value: Localized<T>, locale: Locale): T {
  if (isLocaleRecord(value)) {
    return (value[locale] ?? value[DEFAULT_LOCALE] ?? Object.values(value)[0]) as T;
  }
  return value;
}
