import { ContactButtons } from "@/components/site/contact-buttons";
import { FaqBrowser } from "@/components/site/faq-browser";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand } from "@/components/site/section-band";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.faq.title", "site.faq.intro", "/faq");

export default async function FaqPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <>
      <PageBanner
        title={t("site.faq.title")}
        intro={t("site.faq.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.nav.admissions"), href: "/admissions" }, { label: t("site.nav.faq") }]}
        illustration="faq"
        tone="coral"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand>
        <FaqBrowser />
      </SectionBand>
      <SectionBand tint="primary">
        <div className="grid max-w-2xl gap-3">
          <h2 className="text-2xl">{t("site.faq.stillTitle")}</h2>
          <p className="text-lg text-muted-foreground">{t("site.faq.stillText")}</p>
          <ContactButtons lang={lang} kind="general" whatsappLabel={t("site.cta.whatsapp")} callLabel={t("site.cta.call")} className="pt-2" />
        </div>
      </SectionBand>
    </>
  );
}
