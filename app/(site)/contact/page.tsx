import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactButtons } from "@/components/site/contact-buttons";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand, SectionHeading } from "@/components/site/section-band";
import { TILE_TONES } from "@/components/site/tile-tones";
import { pick, site } from "@/content/site";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const generateMetadata = () => pageMetadata("site.contact.title", "site.contact.intro", "/contact");

export default async function ContactPage() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const c = site.contact;
  const cards = [
    { icon: Phone, label: t("site.contact.call"), value: formatPhone(), href: telHref() },
    { icon: MessageCircle, label: t("site.contact.whatsapp"), value: formatPhone(c.whatsapp), href: whatsappHref("general", lang), external: true },
    { icon: Mail, label: t("site.contact.email"), value: c.email ?? t("site.contact.emailSoon"), href: c.email ? `mailto:${c.email}` : undefined },
    { icon: MapPin, label: t("site.contact.address"), value: pick(lang, c.address), href: c.mapLink ?? undefined, external: true },
  ];

  return (
    <>
      <PageBanner
        title={t("site.contact.title")}
        intro={t("site.contact.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.contact.title") }]}
        illustration="contact"
        tone="sky"
        crumbsLabel={t("site.breadcrumb")}
      />

      <SectionBand>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => {
            const body = (
              <>
                <span className={cn("grid size-12 place-content-center rounded-2xl", TILE_TONES[i])}>
                  <card.icon aria-hidden className="size-6 text-primary" />
                </span>
                <span className="font-heading font-semibold">{card.label}</span>
                <span className="text-muted-foreground">{card.value}</span>
              </>
            );
            const cls = "grid h-full content-start gap-2 rounded-2xl bg-background p-5 ring-1 ring-border";
            return (
              <li key={card.label}>
                {card.href ? (
                  <a href={card.href} {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cn(cls, "lift")}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </SectionBand>

      <SectionBand tint="primary" className="grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title={t("site.contact.mapTitle")} />
          {c.mapEmbedUrl ? (
            <iframe
              src={c.mapEmbedUrl}
              title={t("site.contact.mapFrame")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full rounded-2xl border-0"
            />
          ) : (
            <div className="grid aspect-[4/3] w-full place-content-center gap-2 rounded-2xl bg-background text-center ring-1 ring-border">
              <MapPin aria-hidden className="mx-auto size-10 text-primary/40" />
              <span className="text-muted-foreground">{t("site.contact.mapSoon")}</span>
            </div>
          )}
          {c.mapLink && (
            <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline">
              {t("site.footer.directions")}
            </a>
          )}
        </div>
        <div className="grid content-start gap-8">
          <div>
            <SectionHeading title={t("site.contact.hoursTitle")} />
            <table className="w-full overflow-hidden rounded-2xl bg-background ring-1 ring-border">
              <thead className="bg-muted text-left text-sm">
                <tr>
                  <th scope="col" className="px-4 py-3">{t("site.contact.days")}</th>
                  <th scope="col" className="px-4 py-3">{t("site.contact.time")}</th>
                </tr>
              </thead>
              <tbody>
                {c.hours.map((h, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-4 py-3">{pick(lang, h.days)}</td>
                    <td className="px-4 py-3">{pick(lang, h.time)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-3">
            <h2 className="text-2xl">{t("site.contact.writeTitle")}</h2>
            <p className="text-muted-foreground">{t("site.contact.writeText")}</p>
            <ContactButtons lang={lang} kind="general" whatsappLabel={t("site.cta.whatsapp")} callLabel={t("site.cta.call")} />
          </div>
        </div>
      </SectionBand>
    </>
  );
}
