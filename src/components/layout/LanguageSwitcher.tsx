"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { LOCALES, LOCALE_LABELS } from "@/constants/i18n";
import { useI18n } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="border-primary-100 text-primary-800 hover:bg-primary-50 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        {LOCALE_LABELS[locale]}
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="border-primary-100 absolute right-0 z-20 mt-2 w-36 overflow-hidden rounded-xl border bg-white py-1 shadow-lg"
        >
          {LOCALES.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={locale === code}
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
                className={`hover:bg-primary-50 block w-full px-4 py-2 text-left text-sm ${
                  locale === code ? "text-primary-900 font-semibold" : "text-slate-700"
                }`}
              >
                {LOCALE_LABELS[code]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
