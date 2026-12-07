import { NoticeList, sortedNotices } from "@/components/site/blocks";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand } from "@/components/site/section-band";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.notices.title", "site.notices.intro", "/notices");

export default async function NoticesPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <>
      <PageBanner
        title={t("site.notices.title")}
        intro={t("site.notices.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.notices.title") }]}
        illustration="notices"
        tone="sun"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand>
        <div className="max-w-3xl">
          <NoticeList notices={sortedNotices()} lang={lang} t={t} openFirst />
        </div>
      </SectionBand>
    </>
  );
}
