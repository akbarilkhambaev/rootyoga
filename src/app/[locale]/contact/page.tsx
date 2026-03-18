import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MockupPreview } from "@/components/mockup-preview";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getDictionary } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-32 pb-0 pt-0 sm:space-y-40">
      <section className="border-b border-white/45 bg-[linear-gradient(180deg,rgba(236,224,214,0.76),rgba(245,242,237,0.96))] px-0 pb-20 pt-8 sm:pb-24 lg:pt-12 lg:pb-28">
        <div className="grid w-full gap-0 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex min-h-[520px] flex-col justify-center bg-[#eee1d6] px-6 py-16 sm:px-10 lg:min-h-[760px] lg:px-16 lg:py-20 xl:px-20">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.contactPage.heroEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h1 className="mt-7 text-[3.2rem] leading-[0.94] font-light uppercase tracking-[0.02em] text-foreground sm:text-[4.8rem] lg:text-[6rem] xl:text-[6.8rem]">
              {dictionary.contact.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[44rem]">
              {dictionary.contact.text}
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
            src="/reference/contact-us.jpg"
            alt="ROOT contact page reference"
            className="min-h-[420px] lg:min-h-[760px]"
            frameClassName="inset-[8%_10%]"
            imageClassName="object-top"
            sizes="(min-width: 1024px) 54vw, 100vw"
            priority
          >
            <div className="absolute left-[8%] top-[10%] right-[8%] grid gap-4 sm:max-w-[24rem] lg:max-w-[26rem]">
              {dictionary.contact.socials.map((item) => (
                <div key={item.label} className="bg-white/82 px-5 py-4 backdrop-blur-sm">
                  <div className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">{item.label}</div>
                  <p className="mt-2 text-sm leading-7 text-foreground sm:text-base">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="absolute bottom-[10%] left-[8%] right-[8%] bg-white/72 px-6 py-5 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase backdrop-blur-sm">
              {dictionary.contactPage.heroBadge}
            </div>
          </MockupPreview>
        </div>
      </section>

      <section className="px-0">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.76fr_1.24fr] lg:items-start lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.contactPage.touchEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
              {dictionary.contactPage.touchTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[42rem]">
              {dictionary.contactPage.touchText}
            </p>
            <div className="mt-12 grid gap-4">
              {dictionary.contact.socials.map((item, index) => (
                <div key={item.label} className="bg-[#f4ece5] px-5 py-5 shadow-[0_20px_50px_rgba(62,31,28,0.05)]">
                  <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                  <div className="mt-3 text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">{item.label}</div>
                  <p className="mt-2 text-base leading-7 text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[linear-gradient(180deg,#efe3d7,#d8c4ac)] p-6 sm:p-8 lg:p-10">
            <div className="bg-white/88 px-6 py-6 backdrop-blur-sm sm:px-8 sm:py-8">
              <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
                <span className="size-1.5 rounded-full bg-accent" />
                {dictionary.contactPage.formEyebrow}
                <span className="size-1.5 rounded-full bg-accent" />
              </div>
              <h3 className="mt-5 text-[2rem] font-light uppercase leading-tight text-foreground sm:text-[2.6rem]">
                {dictionary.contact.form.submit}
              </h3>
              <form className="mt-10 grid gap-5">
                <Input className="h-14 rounded-none border-0 bg-[#f7f1eb] px-5" placeholder={dictionary.contact.form.name} />
                <Input className="h-14 rounded-none border-0 bg-[#f7f1eb] px-5" type="email" placeholder={dictionary.contact.form.email} />
                <Textarea className="min-h-44 rounded-none border-0 bg-[#f7f1eb] px-5 py-4" placeholder={dictionary.contact.form.message} />
                <button className="inline-flex w-fit items-center gap-3 border-b border-accent pb-2 text-[11px] font-medium tracking-[0.28em] text-foreground uppercase transition hover:text-accent">
                  {dictionary.contact.form.submit}
                  <ArrowRight className="size-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f1e9e1] px-0 py-24 sm:py-28 lg:py-36">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-center lg:px-16 xl:px-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {dictionary.contactPage.valuesEyebrow}
              <span className="size-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.8rem] lg:text-[4.6rem]">
              {dictionary.contactPage.valuesTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg lg:max-w-[42rem]">
              {dictionary.contactPage.valuesText}
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {dictionary.contactPage.valueItems.map((item, index) => (
              <div key={item} className="min-h-[280px] bg-white/78 px-6 py-8 shadow-[0_20px_50px_rgba(62,31,28,0.05)] lg:min-h-[340px]">
                <div className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">0{index + 1}</div>
                <h3 className="mt-8 text-xl font-medium uppercase tracking-[0.08em] text-foreground lg:text-2xl">{item}</h3>
                <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                  {dictionary.contactPage.valueItemText}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-0 pb-10 sm:pb-12 lg:pb-16">
        <div className="grid w-full gap-0 bg-[linear-gradient(90deg,#d7cabd_0%,#ede5dd_38%,#f5f2ed_100%)] lg:grid-cols-[0.44fr_0.56fr] lg:items-center">
          <MockupPreview
            src="/reference/contact-us.jpg"
            alt="ROOT contact preview"
            className="min-h-[280px] lg:min-h-[360px]"
            frameClassName="inset-[0] border-0"
            imageClassName="object-cover object-top"
            sizes="(min-width: 1024px) 44vw, 100vw"
          />
          <div className="px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 xl:px-20">
            <h2 className="text-[2.6rem] leading-[1.02] font-light uppercase text-foreground sm:text-[3.9rem] lg:text-[4.6rem]">
              {dictionary.contactPage.ctaTitle}
            </h2>
            <div className="mt-10">
              <Link
                href={`/${locale}/membership`}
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