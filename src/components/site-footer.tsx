import Link from "next/link";

import type { Locale } from "@/lib/i18n";

export function SiteFooter({
  locale,
  nav,
  text,
  rights,
}: {
  locale: Locale;
  nav: Array<{ href: string; label: string }>;
  text: string;
  rights: string;
}) {
  return (
    <footer className="mt-16 bg-[#7e5b46] text-[#fff8f2]">
      <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/18 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <Link href={`/${locale}`} className="flex items-center gap-3 text-2xl font-light tracking-[0.35em] uppercase">
              <span className="inline-flex size-2.5 rounded-full bg-[#f3d8b3]" />
              ROOT
            </Link>
            <p className="mt-3 text-sm leading-6 text-white/74">{text}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {nav.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.28em] text-white/80 uppercase transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {['IG', 'TG', 'YT'].map((label) => (
              <span
                key={label}
                className="inline-flex size-8 items-center justify-center rounded-full border border-white/25 text-[10px] tracking-[0.18em] text-white/80"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="pt-5 text-center text-xs tracking-[0.18em] text-white/58 uppercase">© 2026 ROOT. {rights}</div>
      </div>
    </footer>
  );
}