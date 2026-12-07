import { MessageCircle, Phone } from "lucide-react";
import { Illustration } from "@/components/site/illustration";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand } from "@/components/site/section-band";
import { buttonVariants } from "@/components/ui/button";
import { telHref, whatsappHref } from "@/lib/contact";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.careers.title", "site.careers.intro", "/careers");

export default async function CareersPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <>
      <PageBanner
        title={t("site.careers.title")}
        intro={t("site.careers.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.nav.about"), href: "/about" }, { label: t("site.careers.title") }]}
        illustration="careers"
        tone="teal"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div className="grid max-w-2xl gap-4">
          <h2 className="text-2xl sm:text-3xl">{t("site.careers.applyTitle")}</h2>
          <p className="text-lg text-muted-foreground">{t("site.careers.applyText")}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={whatsappHref("careers", lang)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "whatsapp", size: "lg" })}>
              <MessageCircle aria-hidden />
              {t("site.careers.apply")}
            </a>
            <a href={telHref()} className={buttonVariants({ variant: "outline", size: "lg" })}>
              <Phone aria-hidden />
              {t("site.cta.call")}
            </a>
          </div>
        </div>
        <Illustration name="careers" tone="sun" className="mx-auto w-60" />
      </SectionBand>
    </>
  );
}
