"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/common/Logo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { NAV_ITEMS } from "@/constants/nav";
import { useI18n } from "@/lib/i18n";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "sticky top-0 z-30 border-b backdrop-blur transition-all duration-300",
        scrolled ? "border-primary-100 bg-cream/90 shadow-soft" : "bg-cream/70 border-transparent",
      )}
    >
      <div
        className={clsx(
          "container-page flex items-center justify-between transition-all duration-300",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "hover:text-primary-800 text-sm font-medium whitespace-nowrap transition-colors",
                  active ? "text-primary-900 font-semibold" : "text-slate-600",
                )}
              >
                {t(item.tKey)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link href="/login" className="btn-primary px-5 py-2.5 text-sm">
            {t("cta.memberLogin")}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/login" className="btn-primary px-4 py-2 text-xs">
            {t("cta.login")}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="border-primary-100 text-primary-800 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="border-primary-100 bg-cream border-t lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "rounded-lg px-3 py-2 text-base font-medium",
                    active
                      ? "bg-primary-50 text-primary-900"
                      : "hover:bg-primary-50 text-slate-700",
                  )}
                >
                  {t(item.tKey)}
                </Link>
              );
            })}
          </nav>
          <div className="container-page border-primary-100 flex items-center border-t py-4">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
