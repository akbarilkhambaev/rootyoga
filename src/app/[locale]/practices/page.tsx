import Link from "next/link";
import { ArrowRight, Clock3, Sparkles } from "lucide-react";

import { MockupPreview } from "@/components/mockup-preview";
import { getDictionary } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";

export default async function PracticesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-32 pb-0 pt-0 sm:space-y-40">
      <section className="border-b border-white/45 bg-[linear-gradient(180deg,rgba(236,224,214,0.76),rgba(245,242,237,0.96))] px-0 pb-20 pt-8 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="grid w-full gap-0 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex min-h-[520px] flex-col justify-center bg-[#eee1d6] px-6 py-16 sm:px-10 lg:min-h-[760px] lg:px-16 lg:py-20 xl:px-20">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.practicesPage.heroEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h1 className="mt-7 text-[3.2rem] leading-[0.94] font-light uppercase tracking-[0.02em] text-foreground sm:text-[4.8rem] lg:text-[6rem] xl:text-[6.8rem]">
              {dictionary.practices.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[44rem]">
              {dictionary.practices.text}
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
            src="/reference/our-course-01.jpg"
            alt="ROOT course library reference"
            className="min-h-[420px] lg:min-h-[760px]"
            frameClassName="inset-[8%_10%]"
            imageClassName="object-top"
            sizes="(min-width: 1024px) 54vw, 100vw"
            priority
          >
            <div className="absolute left-[8%] top-[10%] bg-white/78 px-5 py-4 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
              {dictionary.practicesPage.heroBadge}
            </div>
            <div className="absolute bottom-[12%] left-[8%] grid gap-4 sm:max-w-[24rem]">
              {dictionary.practices.items.slice(0, 2).map((practice, index) => (
                <div key={practice.title} className="bg-white/80 px-5 py-4 backdrop-blur-sm">
                  <div className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">0{index + 1}</div>
                  <p className="mt-2 text-sm leading-7 text-foreground">{practice.title}</p>
                </div>
              ))}
            </div>
          </MockupPreview>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full py-8 sm:py-12 lg:py-16">
          <div className="overflow-x-auto px-6 sm:px-10 lg:px-16 xl:px-20">
            <div className="flex min-w-max gap-4">
              {dictionary.practices.filters.map((filter, index) => (
                <div
                  key={filter}
                  className={index === 0 ? "bg-[#7e5b46] px-6 py-4 text-[11px] font-medium tracking-[0.22em] text-white uppercase" : "bg-[#f4ece5] px-6 py-4 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase"}
                >
                  {filter}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.practicesPage.coursesEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
            {dictionary.practicesPage.coursesTitle}
          </h2>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {dictionary.practices.items.map((practice, index) => (
              <article key={practice.title} className="flex min-h-[430px] flex-col justify-between bg-[linear-gradient(180deg,#efe3d7,#d8c4ac)] p-6 lg:min-h-[520px] xl:min-h-[560px]">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase">
                    <span>0{index + 1}</span>
                    <span>{practice.level}</span>
                  </div>
                  <div className="mt-10 bg-white/86 px-5 py-4 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
                    {practice.category}
                  </div>
                </div>
                <div className="mt-12 bg-white/88 px-6 py-6 backdrop-blur-sm">
                  <h3 className="text-2xl font-light uppercase leading-tight text-foreground lg:text-[2rem]">{practice.title}</h3>
                  <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">{practice.description}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                    <span className="inline-flex items-center gap-2">
                      <Clock3 className="size-4 text-accent" />
                      {practice.duration}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Sparkles className="size-4 text-accent" />
                      {practice.price}
                    </span>
                  </div>
                  <div className="mt-8">
                    <Link
                      href={`/${locale}/account`}
                      className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
                    >
                      {dictionary.cta.start}
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f1e9e1] px-0 py-24 sm:py-28 lg:py-36">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.practicesPage.whyEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
              {dictionary.practicesPage.whyTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[42rem]">
              {dictionary.practicesPage.whyText}
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {dictionary.practices.items.slice(0, 3).map((practice, index) => (
              <div key={practice.title} className="min-h-[280px] bg-white/78 px-6 py-8 shadow-[0_20px_50px_rgba(62,31,28,0.05)] lg:min-h-[340px]">
                <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                <h3 className="mt-8 text-xl font-medium uppercase tracking-[0.08em] text-foreground lg:text-2xl">{practice.category}</h3>
                <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">{practice.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-0 pb-10 sm:pb-12 lg:pb-16">
        <div className="grid w-full gap-0 bg-[linear-gradient(90deg,#d7cabd_0%,#ede5dd_38%,#f5f2ed_100%)] lg:grid-cols-[0.44fr_0.56fr] lg:items-center">
          <MockupPreview
            src="/reference/our-course-01.jpg"
            alt="ROOT courses preview"
            className="min-h-[280px] lg:min-h-[360px]"
            frameClassName="inset-[0] border-0"
            imageClassName="object-cover object-top"
            sizes="(min-width: 1024px) 44vw, 100vw"
          />
          <div className="px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 xl:px-20">
            <h2 className="text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.9rem] lg:text-[4.6rem]">
              {dictionary.practicesPage.ctaTitle}
            </h2>
            <div className="mt-10">
              <Link
                href={`/${locale}/membership`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.cta.getFree}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}