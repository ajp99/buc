import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { ApproachGrid, CourseCard, NoticeList, PhotoTile, ResourceCard, sortedNotices, SWIPE_ITEM, SWIPE_ROW } from "@/components/site/blocks";
import { DemoSheet } from "@/components/site/demo-sheet";
import { HeroBackdrop } from "@/components/site/hero-backdrop";
import { Illustration } from "@/components/site/illustration";
import { Reveal } from "@/components/site/reveal";
import { SectionBand, SectionHeading } from "@/components/site/section-band";
import { Testimonials } from "@/components/site/testimonials";
import { YoutubeLite } from "@/components/site/youtube-lite";
import { buttonVariants } from "@/components/ui/button";
import { pick, site } from "@/content/site";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";
import { getLang, getT } from "@/lib/i18n-server";
import { SITE_URL } from "@/lib/seo";

function ViewAll({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={buttonVariants({ variant: "outline", className: "mt-6" })}>
      {label} <ArrowRight aria-hidden />
    </Link>
  );
}

export default async function HomePage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: site.brand.name.en,
    url: SITE_URL,
    telephone: `+91${site.contact.phone}`,
    address: site.contact.address.en,
    openingHours: site.contact.hours.map((h) => `${h.days.en} ${h.time.en}`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* 1. Hero + stats */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
        <HeroBackdrop />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pt-8 pb-20 sm:px-6 sm:pb-28 md:grid-cols-[1.1fr_1fr]">
          <div className="enter grid gap-5">
            <p className="flex items-center gap-2 justify-self-start rounded-full bg-background/80 px-4 py-1.5 font-heading text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/15 backdrop-blur">
              <Sparkles aria-hidden className="size-4 text-sun" />
              {t("site.home.trust")}
            </p>
            <h1 className="text-[2.6rem] leading-[1.1] sm:text-6xl lg:text-[4rem]">{pick(lang, site.hero.title)}</h1>
            <p className="max-w-xl text-lg text-foreground/75 sm:text-xl">{pick(lang, site.hero.subtitle)}</p>
            <div className="flex flex-wrap items-center gap-3">
              <DemoSheet size="lg" />
              <a href={whatsappHref("general", lang)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "whatsapp-outline", size: "lg" })}>
                <MessageCircle aria-hidden />
                {t("site.cta.whatsapp")}
              </a>
            </div>
            <a href={telHref()} className="justify-self-start text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
              {t("site.cta.orCall", { phone: formatPhone() })}
            </a>
          </div>
          {site.hero.image ? (
            <Image src={site.hero.image} alt="" width={1200} height={900} priority className="enter-bloom rounded-3xl object-cover shadow-2xl ring-8 ring-background/70" />
          ) : (
            <Illustration name="hero" tone="primary" priority className="enter-bloom float-blob mx-auto w-full max-w-xl" />
          )}
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 pt-2 pb-12 sm:px-6">
          <Reveal as="ul" effect="pop" stagger aria-label={t("site.home.statsLabel")} className="grid grid-cols-3 gap-2 sm:gap-3">
            {site.stats.map((s, i) => (
              <li key={i} className="rounded-2xl bg-background p-3 text-center ring-1 ring-border sm:p-5">
                <p className="font-heading text-2xl font-bold text-primary sm:text-3xl">{s.value}</p>
                <p className="text-xs leading-snug text-muted-foreground sm:text-base">{pick(lang, s.label)}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 2. Courses */}
      <SectionBand>
        <Reveal>
          <SectionHeading eyebrow={t("site.home.coursesEyebrow")} title={t("site.home.coursesTitle")} intro={t("site.courses.intro")} />
        </Reveal>
        {/* Phones: swipeable row with the next card peeking. sm+: grid. */}
        <Reveal effect="pop" stagger className={`${SWIPE_ROW} sm:grid-cols-2 lg:grid-cols-3`}>
          {site.courses.standards.map((c, i) => (
            <CourseCard key={c.std} {...c} lang={lang} t={t} i={i} className={SWIPE_ITEM} />
          ))}
        </Reveal>
      </SectionBand>

      {/* 3. Why us */}
      <SectionBand tint="primary">
        <Reveal>
          <SectionHeading eyebrow={t("site.home.whyEyebrow")} title={t("site.home.whyTitle")} />
        </Reveal>
        <ApproachGrid lang={lang} reveal swipeOnPhone />
        <ViewAll href="/about" label={t("site.cta.learnMore")} />
      </SectionBand>

      {/* 4. Notices */}
      <SectionBand>
        <Reveal>
          <SectionHeading title={t("site.home.noticesTitle")} />
        </Reveal>
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
          <Reveal effect="left">
            <NoticeList notices={sortedNotices().slice(0, 3)} lang={lang} t={t} />
          </Reveal>
          <Reveal effect="right" className="grid justify-items-center gap-4 rounded-3xl bg-sun-soft/60 p-6 text-center max-lg:hidden">
            <Illustration name="notices" tone="primary" className="w-48" />
            <p className="text-muted-foreground">{t("site.home.noticesAside")}</p>
            <Link href="/notices" className={buttonVariants({ variant: "default" })}>
              {t("site.cta.viewAll")} <ArrowRight aria-hidden />
            </Link>
          </Reveal>
        </div>
        <div className="lg:hidden">
          <ViewAll href="/notices" label={t("site.cta.viewAll")} />
        </div>
      </SectionBand>

      {/* 5. Testimonials */}
      <SectionBand tint="sun">
        <Reveal>
          <SectionHeading title={t("site.home.testimonialsTitle")} />
        </Reveal>
        <Reveal effect="right">
          <Testimonials />
        </Reveal>
      </SectionBand>

      {/* 6. Video (hidden until a YouTube ID is set) */}
      {site.video.youtubeId && (
        <SectionBand>
          <Reveal>
            <SectionHeading title={t("site.home.videoTitle")} />
          </Reveal>
          <Reveal effect="pop" className="max-w-3xl">
            <YoutubeLite id={site.video.youtubeId} title={t("site.home.videoTitle")} />
          </Reveal>
        </SectionBand>
      )}

      {/* 7. Gallery peek */}
      <SectionBand tint="teal">
        <Reveal>
          <SectionHeading title={t("site.home.galleryTitle")} />
        </Reveal>
        <Reveal effect="pop" stagger className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {site.gallery.photos.slice(0, 4).map((p, i) => (
            <Link
              key={i}
              href="/gallery"
              data-cursor={t("site.cursor.view")}
              className="lift block rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <PhotoTile src={p.src} caption={pick(lang, p.caption)} i={i} t={t} sizes="(min-width: 1024px) 25vw, 50vw" />
            </Link>
          ))}
        </Reveal>
        <ViewAll href="/gallery" label={t("site.cta.viewAll")} />
      </SectionBand>

      {/* 8. Free resources */}
      <SectionBand>
        <Reveal>
          <SectionHeading title={t("site.home.resourcesTitle")} intro={t("site.home.resourcesText")} />
        </Reveal>
        <Reveal effect="up" stagger className={`${SWIPE_ROW} sm:grid-cols-2 lg:grid-cols-3`}>
          {site.resources.slice(0, 3).map((r, i) => (
            <ResourceCard key={i} r={r} lang={lang} t={t} i={i} className={SWIPE_ITEM} />
          ))}
        </Reveal>
        <ViewAll href="/resources" label={t("site.cta.viewAll")} />
      </SectionBand>
    </>
  );
}
