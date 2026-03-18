"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getAlternateLocale, type Locale, locales } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function swapLocaleInPath(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return `/${nextLocale}`;
  }

  if (locales.includes(segments[0] as Locale)) {
    segments[0] = nextLocale;
    return `/${segments.join("/")}`;
  }

  return `/${nextLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const nextLocale = getAlternateLocale(locale);

  return (
    <Link
      href={swapLocaleInPath(pathname, nextLocale)}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-full border border-border bg-white/70 px-4 text-xs font-semibold tracking-[0.24em] text-foreground uppercase transition hover:bg-white",
      )}
    >
      {label}
    </Link>
  );
}