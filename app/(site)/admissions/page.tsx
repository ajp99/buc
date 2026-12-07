import Link from "next/link";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand, SectionHeading } from "@/components/site/section-band";
import { PlaceholderBadge } from "@/components/site/blocks";
import { Badge } from "@/components/ui/badge";
import { pick, site } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";
import { courseHref } from "@/lib/site-nav";

export const generateMetadata = () => pageMetadata("site.admissions.title", "site.admissions.intro", "/admissions");

const STATUS_VARIANT = { open: "leaf", few: "sun", closed: "destructive" } as const;

export default async function AdmissionsPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const a = site.admissions;
  return (
    <>
      <PageBanner
        title={t("site.admissions.title")}
        intro={t("site.admissions.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.admissions.title") }]}
        illustration="admissions"
        tone="leaf"
        crumbsLabel={t("site.breadcrumb")}
      />

      <SectionBand>
        <SectionHeading title={t("site.admissions.stepsTitle")} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.steps.map((s, i) => (
            <li key={i} className="relative grid content-start gap-2 rounded-2xl bg-background p-5 ring-1 ring-border">
              <span className="grid size-11 place-content-center rounded-full bg-primary font-heading text-lg font-bold text-primary-foreground">{i + 1}</span>
              <span className="text-sm font-semibold text-primary">{t("site.admissions.step", { n: i + 1 })}</span>
              <h3 className="text-lg">{pick(lang, s.title)}</h3>
              <p className="text-muted-foreground">{pick(lang, s.text)}</p>
            </li>
          ))}
        </ol>
      </SectionBand>

      <SectionBand tint="primary">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <h2 className="text-2xl sm:text-3xl">{t("site.admissions.statusTitle", { year: a.year })}</h2>
          {a.statusPlaceholder && <PlaceholderBadge t={t} />}
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {a.status.map((s) => (
            <li key={s.std}>
              <Link href={courseHref(s.std)} className="lift flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-background px-5 ring-1 ring-border">
                <span className="font-heading text-lg font-semibold">{t("site.nav.std", { n: s.std })}</span>
                <Badge variant={STATUS_VARIANT[s.status]}>{t(`site.admissions.status.${s.status}`)}</Badge>
              </Link>
            </li>
          ))}
        </ul>
      </SectionBand>

      <SectionBand>
        <SectionHeading title={t("site.admissions.policiesTitle")} />
        <div className="grid gap-4 md:grid-cols-2">
          {a.policies.map((p, i) => (
            <div key={i} className="grid gap-2 rounded-2xl bg-sun-soft/60 p-6">
              <h3 className="text-lg">{pick(lang, p.title)}</h3>
              <p className="text-muted-foreground">{pick(lang, p.text)}</p>
            </div>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
