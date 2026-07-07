"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/common/SocialIcons";
import { SITE } from "@/constants/site";
import { NAV_ITEMS } from "@/constants/nav";
import { PLAN_LINKS } from "@/constants/plans";
import { useI18n } from "@/lib/i18n";

const SOCIALS = [
  { key: "facebook", label: "Facebook", href: SITE.social.facebook, Icon: FacebookIcon },
  { key: "instagram", label: "Instagram", href: SITE.social.instagram, Icon: InstagramIcon },
  { key: "youtube", label: "YouTube", href: SITE.social.youtube, Icon: YoutubeIcon },
].filter((s) => s.href);

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-primary-100 bg-primary-900 text-cream border-t">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-cream text-xl font-semibold">{SITE.name}</p>
          <p className="text-primary-100 mt-3 max-w-xs text-sm">{t("site.description")}</p>
          {SOCIALS.length > 0 && (
            <div className="mt-4 flex gap-3">
              {SOCIALS.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-primary-100 hover:text-accent-400"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-accent-400 text-sm font-semibold tracking-wide uppercase">
            {t("footer.quickLinks")}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-primary-100 hover:text-cream">
                  {t(item.tKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-accent-400 text-sm font-semibold tracking-wide uppercase">
            {t("footer.plans")}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {PLAN_LINKS.map((plan) => (
              <li key={plan.slug}>
                <Link href={`/plans/${plan.slug}`} className="text-primary-100 hover:text-cream">
                  {plan.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-accent-400 text-sm font-semibold tracking-wide uppercase">
            {t("footer.contact")}
          </p>
          <ul className="text-primary-100 mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-cream">
                {SITE.phone}
              </a>
            </li>
            {SITE.email && (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="hover:text-cream">
                  {SITE.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-primary-800 border-t">
        <p className="container-page text-primary-200 py-5 text-center text-xs">
          © {year} {SITE.legalName}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
