import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/site-content";
import { isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  if (locale === "ru") {
    return {
      title: "ROOT Yoga",
      description: "ROOT — онлайн-платформа йоги с записанными практиками, живыми занятиями и подпиской.",
    };
  }

  return {
    title: "ROOT Yoga",
    description: "ROOT is an online yoga platform with recorded practices, live classes and membership.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale as Locale);

  return (
    <div className="min-h-screen">
      <SiteHeader
        locale={locale}
        nav={dictionary.nav}
        actionLabel={dictionary.cta.join}
        switchLabel={dictionary.switchLabel}
        menuLabel={dictionary.ui.menu}
        menuDescription={dictionary.ui.menuDescription}
      />
      <main>{children}</main>
      <SiteFooter locale={locale} nav={dictionary.nav} text={dictionary.footer.text} rights={dictionary.footer.rights} />
    </div>
  );
}