import { getLang, getT } from "@/lib/i18n-server";
import { ContactButtons } from "./contact-buttons";
import { Illustration } from "./illustration";

/** Closing call-to-action on every public page. */
export async function DemoBand() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <section aria-labelledby="demo-band" className="bg-sun-soft/70">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 sm:grid-cols-[1fr_auto] sm:px-6">
        <div className="grid gap-3">
          <h2 id="demo-band" className="text-2xl sm:text-3xl">{t("site.demo.bandTitle")}</h2>
          <p className="max-w-xl text-lg text-muted-foreground">{t("site.demo.bandText")}</p>
          <ContactButtons lang={lang} kind="demo" whatsappLabel={t("site.cta.whatsapp")} callLabel={t("site.cta.call")} className="pt-2" />
        </div>
        <Illustration name="demo" tone="primary" className="mx-auto w-56 sm:w-72" />
      </div>
    </section>
  );
}
