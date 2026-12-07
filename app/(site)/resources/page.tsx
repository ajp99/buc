import { Illustration } from "@/components/site/illustration";
import { ResourceCard } from "@/components/site/blocks";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand } from "@/components/site/section-band";
import { Chip } from "@/components/ui/chip";
import { pick, site, STANDARDS } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.resources.title", "site.resources.intro", "/resources");

export default async function ResourcesPage({ searchParams }: { searchParams: Promise<{ std?: string; subject?: string }> }) {
  const params = await searchParams;
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const std = STANDARDS.find((n) => String(n) === params.std);
  const subjects = [...new Map(site.resources.map((r) => [r.subject.en, r.subject])).values()];
  const subject = subjects.find((s) => s.en === params.subject)?.en;
  const items = site.resources.filter((r) => (!std || r.std === std) && (!subject || r.subject.en === subject));

  const href = (next: { std?: number; subject?: string }) => {
    const q = new URLSearchParams();
    if (next.std) q.set("std", String(next.std));
    if (next.subject) q.set("subject", next.subject);
    const s = q.toString();
    return s ? `/resources?${s}` : "/resources";
  };

  return (
    <>
      <PageBanner
        title={t("site.resources.title")}
        intro={t("site.resources.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.nav.admissions"), href: "/admissions" }, { label: t("site.resources.title") }]}
        illustration="resources"
        tone="teal"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand className="grid gap-6">
        <nav aria-label={t("site.resources.filterStd")} className="flex flex-wrap gap-2">
          <Chip href={href({ subject })} active={!std}>{t("site.resources.allStd")}</Chip>
          {STANDARDS.map((n) => (
            <Chip key={n} href={href({ std: n, subject })} active={std === n}>{t("site.nav.std", { n })}</Chip>
          ))}
        </nav>
        <nav aria-label={t("site.resources.filterSubject")} className="flex flex-wrap gap-2">
          <Chip href={href({ std })} active={!subject}>{t("site.resources.allSubjects")}</Chip>
          {subjects.map((s) => (
            <Chip key={s.en} href={href({ std, subject: s.en })} active={subject === s.en}>{pick(lang, s)}</Chip>
          ))}
        </nav>
        {items.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((r, i) => (
              <ResourceCard key={i} r={r} lang={lang} t={t} i={i} />
            ))}
          </div>
        ) : (
          <div className="grid justify-items-center gap-3 py-8 text-center">
            <Illustration name="empty" tone="sky" className="w-48" />
            <p className="text-muted-foreground">{t("site.resources.none")}</p>
          </div>
        )}
      </SectionBand>
    </>
  );
}
