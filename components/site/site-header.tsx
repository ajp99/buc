import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LangToggle } from "@/components/lang-toggle";
import { pick, site } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";
import { siteNav } from "@/lib/site-nav";
import { DemoSheet } from "./demo-sheet";
import { DesktopNav } from "./desktop-nav";
import { LoginSoon } from "./login-soon";
import { MobileMenu } from "./mobile-menu";

export async function SiteHeader() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const nav = siteNav(t);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href="/"
          aria-label={pick(lang, site.brand.name)}
          className="min-w-0 rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {/* Name hidden on 1024–1279px where the full nav needs the room; aria-label keeps it accessible. */}
          <Logo lang={lang} className="max-sm:[&>span:last-child]:text-sm lg:max-xl:[&>span:last-child]:hidden" />
        </Link>
        <DesktopNav entries={nav} label={t("site.nav.main")} />
        <div className="flex shrink-0 items-center gap-1">
          <div className="hidden items-center gap-1 lg:flex">
            <LangToggle compact />
            <LoginSoon />
          </div>
          <DemoSheet short size="sm" />
          <MobileMenu entries={nav} />
        </div>
      </div>
    </header>
  );
}
