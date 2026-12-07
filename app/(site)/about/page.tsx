import Image from "next/image";
import { GraduationCap, Sparkles, UserRound } from "lucide-react";
import { ApproachGrid, TILE_TONES } from "@/components/site/blocks";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand, SectionHeading } from "@/components/site/section-band";
import { pick, site } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const generateMetadata = () => pageMetadata("site.about.title", "site.about.intro", "/about");

export default async function AboutPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const teacher = site.about.teacher;
  return (
    <>
      <PageBanner
        title={t("site.about.title")}
        intro={t("site.about.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.about.title") }]}
        illustration="about"
        tone="sun"
        crumbsLabel={t("site.breadcrumb")}
      />

      <SectionBand>
        <div className="grid items-start gap-8 md:grid-cols-[18rem_1fr]">
          {teacher.photo ? (
            <Image src={teacher.photo} alt={pick(lang, teacher.name)} width={600} height={720} className="w-full rounded-3xl object-cover shadow-lg" />
          ) : (
            <div className="grid aspect-[5/6] w-full place-content-center rounded-3xl bg-primary-soft">
              <UserRound aria-hidden className="size-20 text-primary/40" />
            </div>
          )}
          <div className="grid gap-4">
            <SectionHeading eyebrow={t("site.about.teacherTitle")} title={pick(lang, teacher.name)} />
            <ul className="-mt-4 flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
              <li className="flex items-center gap-2"><GraduationCap aria-hidden className="size-5 text-primary" />{pick(lang, teacher.qualifications)}</li>
              <li className="flex items-center gap-2"><Sparkles aria-hidden className="size-5 text-primary" />{pick(lang, teacher.experience)}</li>
            </ul>
            <p className="text-lg leading-relaxed">{pick(lang, teacher.bio)}</p>
          </div>
        </div>
      </SectionBand>

      <SectionBand tint="primary">
        <SectionHeading title={t("site.about.valuesTitle")} />
        <div className="grid gap-4 sm:grid-cols-3">
          {site.about.values.map((v, i) => (
            <div key={i} className={cn("grid content-start gap-2 rounded-2xl p-6", TILE_TONES[i % TILE_TONES.length])}>
              <h3 className="text-lg">{pick(lang, v.title)}</h3>
              <p className="text-muted-foreground">{pick(lang, v.text)}</p>
            </div>
          ))}
        </div>
      </SectionBand>

      <SectionBand>
        <SectionHeading title={t("site.home.whyTitle")} />
        <ApproachGrid lang={lang} />
      </SectionBand>

      <SectionBand tint="sun">
        <SectionHeading title={t("site.about.teamTitle")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.about.team.map((m, i) => (
            <li key={i} className="grid justify-items-center gap-3 rounded-2xl bg-background p-6 text-center ring-1 ring-border">
              {m.photo ? (
                <Image src={m.photo} alt={pick(lang, m.name)} width={160} height={160} className="size-24 rounded-full object-cover" />
              ) : (
                <span className={cn("grid size-24 place-content-center rounded-full", TILE_TONES[(i + 2) % TILE_TONES.length])}>
                  <UserRound aria-hidden className="size-10 text-primary/50" />
                </span>
              )}
              <h3 className="text-base">{pick(lang, m.name)}</h3>
              <p className="text-sm text-muted-foreground">{pick(lang, m.subject)}</p>
            </li>
          ))}
        </ul>
      </SectionBand>
    </>
  );
}
