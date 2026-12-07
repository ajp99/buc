import { CourseCard } from "@/components/site/blocks";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand } from "@/components/site/section-band";
import { site } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.courses.title", "site.courses.intro", "/courses");

export default async function CoursesPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <>
      <PageBanner
        title={t("site.courses.title")}
        intro={t("site.courses.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.courses.title") }]}
        illustration="courses"
        tone="sky"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.courses.standards.map((c, i) => (
            <CourseCard key={c.std} {...c} lang={lang} t={t} i={i} />
          ))}
        </div>
      </SectionBand>
    </>
  );
}
