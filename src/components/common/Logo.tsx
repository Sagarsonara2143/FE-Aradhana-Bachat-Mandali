import Link from "next/link";
import { SITE } from "@/constants/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="font-display text-primary-900 flex items-center gap-2 text-lg font-semibold sm:text-xl"
    >
      <span className="bg-primary-800 text-cream flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">
        AB
      </span>
      <span className="whitespace-nowrap">{SITE.name}</span>
    </Link>
  );
}
