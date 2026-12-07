import Link from "next/link";
import { ChevronDown, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { pick, site } from "@/content/site";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";
import { getLang, getT } from "@/lib/i18n-server";
import { siteNav, type NavLink } from "@/lib/site-nav";

function LinkList({ links }: { links: NavLink[] }) {
  return (
    <ul className="grid gap-1">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="flex min-h-10 items-center text-muted-foreground hover:text-primary hover:underline">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function SiteFooter() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const groups = siteNav(t).flatMap((e) => ("links" in e ? [e] : []));
  const extra = [
    { href: "/notices", label: t("site.nav.notices") },
    { href: "/contact", label: t("site.nav.contact") },
  ];
  const social = Object.entries(site.contact.social).filter(([, url]) => url) as [string, string][];
  const c = site.contact;

  return (
    <footer className="border-t bg-primary-soft/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_2fr]">
        <div className="grid content-start gap-4">
          <Logo lang={lang} />
          <p className="max-w-sm text-muted-foreground">{pick(lang, site.brand.tagline)}</p>
          <ul className="grid gap-2">
            <li className="flex gap-2"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{pick(lang, c.address)}</li>
            <li>
              <a href={telHref()} className="flex min-h-10 items-center gap-2 hover:text-primary">
                <Phone aria-hidden className="size-4 text-primary" />{formatPhone()}
              </a>
            </li>
            <li>
              <a href={whatsappHref("general", lang)} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-2 hover:text-primary">
                <MessageCircle aria-hidden className="size-4 text-primary" />{t("site.cta.whatsapp")}
              </a>
            </li>
            <li className="flex gap-2">
              <Clock aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold">{t("site.footer.hours")}: </span>
                {c.hours.map((h) => `${pick(lang, h.days)} · ${pick(lang, h.time)}`).join(" | ")}
              </span>
            </li>
            {c.mapLink && (
              <li>
                <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className="text-primary underline">{t("site.footer.directions")}</a>
              </li>
            )}
          </ul>
        </div>

        {/* Desktop: columns. Phones: collapsible groups. */}
        <div className="hidden gap-8 sm:grid sm:grid-cols-3">
          {groups.map((g, i) => (
            <div key={g.label}>
              <h2 className="mb-2 text-base">{g.label}</h2>
              <LinkList links={i === groups.length - 1 ? [...g.links, ...extra] : g.links} />
            </div>
          ))}
        </div>
        <div className="grid gap-2 sm:hidden">
          {groups.map((g, i) => (
            <details key={g.label} className="group rounded-2xl bg-background px-4 ring-1 ring-border">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-heading font-semibold">
                {g.label}
                <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-3">
                <LinkList links={i === groups.length - 1 ? [...g.links, ...extra] : g.links} />
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-muted-foreground sm:px-6">
          <p>{t("site.footer.rights", { year: new Date().getFullYear(), name: pick(lang, site.brand.name) })}</p>
          <p className="basis-full sm:basis-auto">{t("site.footer.privacyNote")}</p>
          <nav aria-label={t("site.footer.follow")} className="flex flex-wrap items-center gap-4">
            {social.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-primary">{name}</a>
            ))}
            <Link href="/privacy" className="hover:text-primary hover:underline">{t("site.nav.privacy")}</Link>
            <Link href="/terms" className="hover:text-primary hover:underline">{t("site.nav.terms")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
