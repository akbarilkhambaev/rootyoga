import Link from "next/link";
import { ArrowRight, CirclePlay, Star } from "lucide-react";

import { MockupPreview } from "@/components/mockup-preview";
import { getDictionary } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const partnerMarks = dictionary.homePage.partnerMarks;

  return (
    <div className="space-y-32 pb-0 pt-0 sm:space-y-40">
      <section className="border-b border-white/45 bg-[linear-gradient(180deg,rgba(236,224,214,0.8),rgba(245,242,237,0.95))] px-0 pb-20 pt-8 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="grid w-full gap-0 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex min-h-[620px] flex-col justify-center bg-[#efe3d7] px-6 py-16 sm:px-10 lg:min-h-[760px] lg:px-16 lg:py-20 xl:px-20">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.hero.eyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h1 className="mt-7 text-[3.7rem] leading-[0.92] font-light uppercase tracking-[0.02em] text-foreground sm:text-[5.2rem] lg:text-[6.4rem] xl:text-[7.2rem]">
              {dictionary.hero.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[46rem]">
              {dictionary.hero.subtitle}
            </p>
            <div className="mt-14">
              <Link
                href={`/${locale}/practices`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.hero.primary}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <MockupPreview
            src="/reference/yoga.jpg"
            alt="ROOT home reference layout"
            className="min-h-[480px] bg-[#e2dbd5] lg:min-h-[760px]"
            frameClassName="inset-[7%_9%]"
            imageClassName="object-top"
            overlayClassName="bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(62,31,28,0.12))]"
            sizes="(min-width: 1024px) 52vw, 100vw"
            priority
          >
            <div className="absolute bottom-14 left-[-2%] h-28 w-72 rounded-full border border-white/35" />
            <div className="absolute bottom-8 right-[10%] h-36 w-36 rounded-full border border-white/28" />
            <div className="absolute left-[18%] top-[18%] h-12 w-12 rounded-full border border-white/50 bg-white/10 backdrop-blur-sm" />
            <div className="absolute bottom-10 left-10 inline-flex items-center gap-3 rounded-full bg-white/70 px-4 py-3 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
              <CirclePlay className="size-4" />
              {dictionary.homePage.heroBadge}
            </div>
          </MockupPreview>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full py-8 text-center sm:py-12 lg:py-16">
          <div className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.homePage.philosophyEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.5rem]">
            {dictionary.philosophy.title}
          </h2>
          <p className="mt-6 px-6 text-base leading-8 text-muted-foreground sm:px-12 sm:text-lg lg:px-20 xl:px-32">
            {dictionary.philosophy.text}
          </p>
          <div className="mt-18 grid gap-10 px-6 sm:px-10 lg:grid-cols-[1fr_400px_1fr] lg:items-center lg:px-16 xl:px-20">
            <div className="grid gap-6">
              {dictionary.philosophy.pillars.slice(0, 2).map((pillar) => (
                <div key={pillar.title} className="ml-auto w-full max-w-none rounded-none bg-[#faf6f1] px-6 py-6 text-left shadow-[0_20px_50px_rgba(62,31,28,0.06)] lg:max-w-[26rem] xl:max-w-[30rem]">
                  <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">{pillar.title}</div>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{pillar.text}</p>
                </div>
              ))}
            </div>
            <MockupPreview
              src="/reference/yoga.jpg"
              alt="ROOT teacher portrait"
              className="mx-auto h-[440px] w-full max-w-none lg:h-[540px]"
              frameClassName="inset-[7%_8%]"
              imageClassName="object-cover object-center"
              contain={false}
              sizes="(min-width: 1024px) 26vw, 100vw"
            />
            <div className="grid gap-6">
              {dictionary.hero.highlights.slice(0, 2).map((item, index) => (
                <div key={item} className="mr-auto w-full max-w-none rounded-none bg-[#faf6f1] px-6 py-6 text-left shadow-[0_20px_50px_rgba(62,31,28,0.06)] lg:max-w-[26rem] xl:max-w-[30rem]">
                  <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f1e9e1] px-0 py-24 text-center sm:py-28 lg:py-36">
        <div className="w-full">
          <div className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.homePage.welcomeEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 px-6 text-[2.7rem] leading-[1.02] font-light uppercase text-foreground sm:px-12 sm:text-[4rem] lg:px-20 lg:text-[4.9rem]">
            {dictionary.aboutPreview.title} {dictionary.homePage.welcomeTitleSuffix}
          </h2>
          <p className="mt-6 px-6 text-base leading-8 text-muted-foreground sm:px-12 sm:text-lg lg:px-24 xl:px-40">
            {dictionary.aboutPreview.text}
          </p>
          <div className="mt-12 text-5xl font-light italic text-accent lg:text-6xl">{dictionary.homePage.founderName}</div>
          <p className="mt-2 text-[11px] tracking-[0.28em] text-muted-foreground uppercase">{dictionary.homePage.founderRole}</p>
          <div className="mt-10">
            <Link
              href={`/${locale}/about`}
              className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
            >
              {dictionary.homePage.aboutLinkLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="px-0">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:px-16 xl:px-20">
          <MockupPreview
            src="/reference/yoga.jpg"
            alt="ROOT flowing practice video"
            videoSrc="/reference/yoga.mp4"
            poster="/reference/yoga.jpg"
            className="relative mx-auto aspect-square w-full max-w-none lg:min-h-[620px]"
            frameClassName="inset-[8%]"
            imageClassName="object-cover object-center"
            contain={false}
            sizes="(min-width: 1024px) 44vw, 100vw"
          >
            <div className="absolute bottom-8 left-8 inline-flex items-center gap-3 rounded-full bg-white/72 px-4 py-3 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
              <CirclePlay className="size-4" />
              {dictionary.homePage.videoBadge}
            </div>
          </MockupPreview>
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.homePage.servicesEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.5rem]">
              {dictionary.homePage.servicesTitle}
            </h2>
            <div className="mt-12 space-y-10">
              {dictionary.directions.items.map((item, index) => (
                <div key={item.title} className="grid grid-cols-[44px_1fr] gap-4">
                  <div className="flex size-11 items-center justify-center rounded-full border border-border text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium uppercase tracking-[0.08em] text-foreground lg:text-xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-muted-foreground sm:text-base">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-0">
        <div className="grid w-full gap-10 px-6 sm:px-10 lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:px-16 xl:px-20">
          <div className="bg-[#f1e9e1] px-8 py-14 lg:px-10 lg:py-16">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.homePage.coursesEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.4rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.6rem] lg:text-[4.2rem]">
              {dictionary.homePage.coursesTitle}
            </h2>
            <div className="mt-12">
              <Link
                href={`/${locale}/practices`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.homePage.coursesLinkLabel}
              </Link>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {dictionary.practices.items.slice(0, 3).map((practice, index) => (
              <Link key={practice.title} href={`/${locale}/practices`} className="group block">
                <div className="flex min-h-[360px] flex-col justify-between bg-[linear-gradient(180deg,#d9cdbd,#bfa88b)] p-6 transition group-hover:translate-y-[-4px] lg:min-h-[430px]">
                  <div className="text-[11px] font-medium tracking-[0.24em] text-white/80 uppercase">0{index + 1}</div>
                  <div className="bg-white/82 px-4 py-3 text-center text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
                    {practice.category}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full text-center">
          <div className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.homePage.testimonialsEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 px-6 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:px-12 sm:text-[3.9rem] lg:px-20 lg:text-[4.6rem]">
            {dictionary.testimonials.title}
          </h2>
          <div className="mt-14 bg-[#f4ece5] px-8 py-14 shadow-[0_20px_50px_rgba(62,31,28,0.05)] sm:px-12 sm:py-16 lg:px-20 lg:py-20">
            <div className="flex items-center justify-center gap-2 text-[#d6a447]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </div>
            <p className="mt-8 text-base leading-9 text-muted-foreground sm:text-lg lg:px-20 xl:px-32">
              “{dictionary.testimonials.items[0]?.quote}”
            </p>
            <div className="mt-10 text-5xl font-light italic text-accent lg:text-6xl">{dictionary.testimonials.items[0]?.author}</div>
            <p className="mt-2 text-[11px] tracking-[0.28em] text-muted-foreground uppercase">{dictionary.testimonials.items[0]?.role}</p>
          </div>
        </div>
      </section>

      <section className="px-0">
        <div className="grid w-full gap-0 bg-[linear-gradient(90deg,#d7cabd_0%,#ede5dd_38%,#f5f2ed_100%)] lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
          <MockupPreview
            src="/reference/our-course-01.jpg"
            alt="ROOT course reference layout"
            className="min-h-[280px] lg:min-h-[360px]"
            frameClassName="inset-[0] border-0"
            imageClassName="object-cover object-top"
            overlayClassName="bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(62,31,28,0.18))]"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
          <div className="px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 xl:px-20">
            <h2 className="text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.9rem] lg:text-[4.6rem]">
              {dictionary.homePage.ctaTitle}
            </h2>
            <div className="mt-10">
              <Link
                href={`/${locale}/membership`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.homePage.ctaLinkLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-0 pb-10 sm:pb-12 lg:pb-16">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.74fr_1.26fr] lg:items-center lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.homePage.growthEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.4rem]">
              {dictionary.homePage.growthTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[44rem]">{dictionary.blog.text}</p>
            <div className="mt-10">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
              >
                {dictionary.cta.join}
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {partnerMarks.map((mark) => (
              <div key={mark} className="flex min-h-[120px] items-center justify-center border border-border/60 bg-white/40 px-4 text-center text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase lg:min-h-[150px]">
                {mark}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}