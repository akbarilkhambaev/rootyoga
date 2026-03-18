import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MockupPreview } from "@/components/mockup-preview";
import { getDictionary } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-32 pb-0 pt-0 sm:space-y-40">
      <section className="border-b border-white/45 bg-[linear-gradient(180deg,rgba(236,224,214,0.76),rgba(245,242,237,0.96))] px-0 pb-20 pt-8 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="grid w-full gap-0 lg:grid-cols-[0.98fr_1.02fr]">
          <MockupPreview
            src="/reference/yoga.jpg"
            alt="ROOT teacher portrait"
            className="min-h-[520px] lg:min-h-[760px]"
            frameClassName="inset-[8%_10%]"
            imageClassName="object-cover object-center"
            contain={false}
            sizes="(min-width: 1024px) 49vw, 100vw"
            priority
          >
            <div className="absolute left-[10%] top-[12%] h-16 w-16 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm" />
            <div className="absolute bottom-[10%] right-[10%] h-28 w-28 rounded-full border border-white/24" />
            <div className="absolute bottom-8 left-8 right-8 bg-white/18 px-5 py-5 text-sm leading-7 text-white/88 backdrop-blur-sm sm:left-12 sm:right-12 sm:px-6">
              {dictionary.about.portraitNote}
            </div>
          </MockupPreview>
          <div className="flex min-h-[520px] flex-col justify-center bg-[#efe4d9] px-6 py-16 sm:px-10 lg:min-h-[760px] lg:px-16 lg:py-20 xl:px-20">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.aboutPage.heroEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h1 className="mt-7 text-[3.2rem] leading-[0.94] font-light uppercase tracking-[0.02em] text-foreground sm:text-[4.7rem] lg:text-[6rem] xl:text-[6.6rem]">
              {dictionary.about.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[44rem]">
              {dictionary.about.intro}
            </p>
            <div className="mt-14">
              <Link
                href={`/${locale}/practices`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.cta.explore}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full py-8 text-center sm:py-12 lg:py-16">
          <div className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.aboutPage.storyEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 px-6 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:px-12 sm:text-[3.8rem] lg:px-20 lg:text-[4.5rem]">
            {dictionary.aboutPage.storyTitle}
          </h2>
          <div className="mt-16 grid w-full gap-8 px-6 sm:px-10 lg:grid-cols-3 lg:px-16 xl:px-20">
            {dictionary.about.story.map((paragraph, index) => (
              <div
                key={paragraph}
                className="flex min-h-[300px] flex-col justify-between bg-[#faf6f1] px-6 py-8 text-left shadow-[0_20px_50px_rgba(62,31,28,0.06)] lg:min-h-[360px]"
              >
                <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                <p className="mt-10 text-base leading-8 text-muted-foreground sm:text-lg">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f1e9e1] px-0 py-24 sm:py-28 lg:py-36">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.aboutPage.approachEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
              {dictionary.aboutPage.approachTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[42rem]">
              {dictionary.aboutPage.approachText}
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {dictionary.about.approach.map((item, index) => (
              <div key={item.title} className="min-h-[280px] bg-white/78 px-6 py-8 shadow-[0_20px_50px_rgba(62,31,28,0.05)] lg:min-h-[340px]">
                <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                <h3 className="mt-8 text-xl font-medium uppercase tracking-[0.08em] text-foreground lg:text-2xl">{item.title}</h3>
                <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-0 pb-10 sm:pb-12 lg:pb-16">
        <div className="grid w-full gap-0 bg-[linear-gradient(90deg,#d7cabd_0%,#ede5dd_38%,#f5f2ed_100%)] lg:grid-cols-[0.44fr_0.56fr] lg:items-center">
          <MockupPreview
            src="/reference/about-us.jpg"
            alt="ROOT about editorial preview"
            className="min-h-[280px] lg:min-h-[360px]"
            frameClassName="inset-[0] border-0"
            imageClassName="object-cover object-top"
            sizes="(min-width: 1024px) 44vw, 100vw"
          />
          <div className="px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 xl:px-20">
            <h2 className="text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.9rem] lg:text-[4.6rem]">
              {dictionary.aboutPage.ctaTitle}
            </h2>
            <div className="mt-10">
              <Link
                href={`/${locale}/practices`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.cta.start}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}