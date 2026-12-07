import { Info } from "lucide-react";
import { pick, site } from "@/content/site";
import type { LegalSection } from "@/content/legal";
import { formatDate } from "@/lib/dates";
import { getLang, getT } from "@/lib/i18n-server";
import { PageBanner } from "./page-banner";
import { SectionBand } from "./section-band";

export async function LegalPage({ titleKey, introKey, sections }: { titleKey: string; introKey: string; sections: LegalSection[] }) {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const l = site.legal;
  return (
    <>
      <PageBanner
        title={t(titleKey)}
        intro={t(introKey)}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t(titleKey) }]}
        illustration="legal"
        tone="primary"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand>
        <article className="grid max-w-3xl gap-8">
          <div className="grid gap-2">
            <p className="flex items-start gap-2 rounded-2xl bg-sun-soft/70 p-4 font-semibold">
              <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
              {t("site.legal.draft")}
            </p>
            <p className="text-sm text-muted-foreground">{t("site.legal.updated", { date: formatDate(l.updated, lang) })}</p>
          </div>
          {sections.map((s) => (
            <section key={s.heading.en} className="grid gap-3">
              <h2 className="text-xl">{pick(lang, s.heading)}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">{pick(lang, p)}</p>
              ))}
            </section>
          ))}
          <p className="border-t pt-6 text-sm text-muted-foreground">
            {t("site.legal.operator", { business: pick(lang, l.businessName), owner: pick(lang, l.ownerName), city: pick(lang, l.city) })}
          </p>
        </article>
      </SectionBand>
    </>
  );
}
