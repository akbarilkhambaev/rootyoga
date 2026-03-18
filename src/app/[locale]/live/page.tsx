import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MonitorPlay } from "lucide-react";

import { MockupPreview } from "@/components/mockup-preview";
import { getDictionary } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";

export default async function LivePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-32 pb-0 pt-0 sm:space-y-40">
      <section className="border-b border-white/45 bg-[linear-gradient(180deg,rgba(236,224,214,0.76),rgba(245,242,237,0.96))] px-0 pb-20 pt-8 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="grid w-full gap-0 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex min-h-[520px] flex-col justify-center bg-[#eee1d6] px-6 py-16 sm:px-10 lg:min-h-[760px] lg:px-16 lg:py-20 xl:px-20">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.livePage.heroEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h1 className="mt-7 text-[3.2rem] leading-[0.94] font-light uppercase tracking-[0.02em] text-foreground sm:text-[4.8rem] lg:text-[6rem] xl:text-[6.8rem]">
              {dictionary.live.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[44rem]">
              {dictionary.live.text}
            </p>
            <div className="mt-10 bg-[#f4ece5] px-5 py-5 text-sm leading-8 text-muted-foreground shadow-[0_20px_50px_rgba(62,31,28,0.05)]">
              {dictionary.live.note}
            </div>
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
            alt="ROOT live practice preview"
            videoSrc="/reference/yoga.mp4"
            poster="/reference/yoga.jpg"
            className="min-h-[420px] lg:min-h-[760px]"
            frameClassName="inset-[8%_10%]"
            imageClassName="object-cover object-center"
            contain={false}
            sizes="(min-width: 1024px) 54vw, 100vw"
            priority
          >
            <div className="absolute left-[8%] top-[10%] right-[8%] grid gap-4 sm:max-w-[24rem] lg:max-w-[28rem]">
              {dictionary.live.items.slice(0, 2).map((session, index) => (
                <div key={session.title} className="bg-white/82 px-5 py-4 backdrop-blur-sm">
                  <div className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">0{index + 1}</div>
                  <p className="mt-2 text-sm leading-7 text-foreground sm:text-base">{session.title}</p>
                </div>
              ))}
            </div>
            <div className="absolute bottom-[10%] left-[8%] right-[8%] bg-white/72 px-6 py-5 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
              {dictionary.livePage.heroBadge}
            </div>
          </MockupPreview>
        </div>
      </section>

      <section className="px-0">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {dictionary.livePage.calendarEyebrow}
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
            {dictionary.livePage.calendarTitle}
          </h2>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {dictionary.live.items.map((session, index) => (
              <article key={session.title} className="flex min-h-[430px] flex-col justify-between bg-[linear-gradient(180deg,#efe3d7,#d8c4ac)] p-6 lg:min-h-[520px]">
                <div>
                  <div className="text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase">0{index + 1}</div>
                  <div className="mt-10 bg-white/86 px-5 py-4 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
                    {session.format}
                  </div>
                </div>
                <div className="mt-12 bg-white/88 px-6 py-6 backdrop-blur-sm">
                  <h3 className="text-2xl font-light uppercase leading-tight text-foreground lg:text-[2rem]">{session.title}</h3>
                  <div className="mt-6 grid gap-4 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                    <div className="inline-flex items-center gap-2">
                      <CalendarDays className="size-4 text-accent" />
                      {session.date}
                    </div>
                    <div className="inline-flex items-center gap-2">
                      <Clock3 className="size-4 text-accent" />
                      {session.duration}
                    </div>
                    <div className="inline-flex items-center gap-2">
                      <MonitorPlay className="size-4 text-accent" />
                      {session.format}
                    </div>
                  </div>
                  <p className="mt-6 text-sm leading-8 text-muted-foreground sm:text-base">{session.focus}</p>
                  <div className="mt-8">
                    <Link
                      href={`/${locale}/contact`}
                      className="inline-flex items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent"
                    >
                      {dictionary.cta.join}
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
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-center lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.livePage.benefitsEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
              {dictionary.livePage.benefitsTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[42rem]">
              {dictionary.livePage.benefitsText}
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {dictionary.livePage.benefitItems.map((item, index) => (
              <div key={item} className="min-h-[280px] bg-white/78 px-6 py-8 shadow-[0_20px_50px_rgba(62,31,28,0.05)] lg:min-h-[340px]">
                <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                <h3 className="mt-8 text-xl font-medium uppercase tracking-[0.08em] text-foreground lg:text-2xl">{item}</h3>
                <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                  {dictionary.livePage.benefitItemText}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}