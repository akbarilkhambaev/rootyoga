"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { LocaleSwitcher } from "@/components/locale-switcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
  nav: Array<{ href: string; label: string }>;
  actionLabel: string;
  switchLabel: string;
  menuLabel: string;
  menuDescription: string;
};

export function SiteHeader({ locale, nav, actionLabel, switchLabel, menuLabel, menuDescription }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-background/80 backdrop-blur-md">
      <div className="flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-3 text-foreground transition-opacity hover:opacity-85">
          <span className="inline-flex size-2.5 rounded-full bg-accent shadow-[0_0_20px_rgba(198,168,122,0.85)]" />
          <span className="text-2xl font-light tracking-[0.35em] uppercase">ROOT</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={`/${locale}/membership`}
            className="text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
          >
            {actionLabel}
          </Link>
          <LocaleSwitcher locale={locale} label={switchLabel} />
        </div>
        <div className="flex items-center gap-3 lg:hidden">
          <LocaleSwitcher locale={locale} label={switchLabel} />
          <Sheet>
            <SheetTrigger asChild>
              <button className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-white/70 backdrop-blur-sm">
                <Menu className="size-4" />
                <span className="sr-only">{menuLabel}</span>
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>ROOT</SheetTitle>
                <SheetDescription>{menuDescription}</SheetDescription>
              </SheetHeader>
              <div className="mt-10 flex flex-col gap-5">
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} className="text-lg text-foreground">
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button asChild className="mt-8">
                <Link href={`/${locale}/membership`}>{actionLabel}</Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}