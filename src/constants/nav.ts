import type { MessageKey } from "@/constants/i18n";

export type NavItem = {
  label: string;
  href: string;
  tKey: MessageKey;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", tKey: "nav.home" },
  { label: "About", href: "/about", tKey: "nav.about" },
  { label: "Plans", href: "/plans", tKey: "nav.plans" },
  { label: "Legal", href: "/legal", tKey: "nav.legal" },
  { label: "Gallery", href: "/gallery", tKey: "nav.gallery" },
  { label: "Videos", href: "/videos", tKey: "nav.videos" },
  { label: "Events", href: "/events", tKey: "nav.events" },
  { label: "Contact", href: "/contact", tKey: "nav.contact" },
];
