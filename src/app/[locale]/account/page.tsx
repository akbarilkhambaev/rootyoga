import Link from "next/link";
import { ArrowRight, LockKeyhole, ReceiptText, Video } from "lucide-react";

import { MockupPreview } from "@/components/mockup-preview";
import { getDictionary } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";

const icons = [LockKeyhole, Video, ReceiptText];

export default async function AccountPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-32 pb-0 pt-0 sm:space-y-40">
      <section className="border-b border-white/45 bg-[linear-gradient(180deg,rgba(236,224,214,0.76),rgba(245,242,237,0.96))] px-0 pb-20 pt-8 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="grid w-full gap-0 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex min-h-[520px] flex-col justify-center bg-[#eee1d6] px-6 py-16 sm:px-10 lg:min-h-[760px] lg:px-16 lg:py-20 xl:px-20">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.accountPage.heroEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h1 className="mt-7 text-[3.2rem] leading-[0.94] font-light uppercase tracking-[0.02em] text-foreground sm:text-[4.8rem] lg:text-[6rem] xl:text-[6.8rem]">
              {dictionary.account.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[44rem]">
              {dictionary.account.text}
            </p>
            <div className="mt-14">
              <Link
                href={`/${locale}/membership`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.cta.join}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <MockupPreview
            src="/reference/yoga.jpg"
            alt="ROOT account preview"
            className="min-h-[420px] lg:min-h-[760px]"
            frameClassName="inset-[8%_10%]"
            imageClassName="object-cover object-center"
            contain={false}
            sizes="(min-width: 1024px) 54vw, 100vw"
            priority
          >
            <div className="absolute bottom-[10%] left-[8%] right-[8%] grid gap-4 lg:grid-cols-3">
              {dictionary.account.sections.map((section, index) => {
                const Icon = icons[index];

                return (
                  <div key={section.title} className="bg-white/82 px-5 py-5 backdrop-blur-sm">
                    <div className="inline-flex size-10 items-center justify-center rounded-full bg-[#f4ece5] text-accent">
                      <Icon className="size-4" />
                    </div>
                    <p className="mt-4 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase">{section.title}</p>
                  </div>
                );
              })}
            </div>
          </MockupPreview>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.accountPage.sectionsEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
            {dictionary.accountPage.sectionsTitle}
          </h2>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {dictionary.account.sections.map((section, index) => {
              const Icon = icons[index];

              return (
                <article key={section.title} className="flex min-h-[360px] flex-col justify-between bg-[linear-gradient(180deg,#efe3d7,#d8c4ac)] p-6 lg:min-h-[460px]">
                  <div>
                    <div className="inline-flex size-12 items-center justify-center rounded-full bg-white/70 text-accent backdrop-blur-sm">
                      <Icon className="size-5" />
                    </div>
                    <div className="mt-10 bg-white/86 px-5 py-4 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
                      0{index + 1}
                    </div>
                  </div>
                  <div className="mt-12 bg-white/88 px-6 py-6 backdrop-blur-sm">
                    <h3 className="text-2xl font-light uppercase leading-tight text-foreground lg:text-[2rem]">{section.title}</h3>
                    <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">{section.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f1e9e1] px-0 py-24 sm:py-28 lg:py-36">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-center lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.accountPage.accessEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
              {dictionary.accountPage.accessTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[42rem]">
              {dictionary.accountPage.accessText}
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {dictionary.accountPage.accessItems.map((item, index) => (
              <div key={item} className="min-h-[280px] bg-white/78 px-6 py-8 shadow-[0_20px_50px_rgba(62,31,28,0.05)] lg:min-h-[340px]">
                <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                <h3 className="mt-8 text-xl font-medium uppercase tracking-[0.08em] text-foreground lg:text-2xl">{item}</h3>
                <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                  {dictionary.accountPage.accessItemText}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}