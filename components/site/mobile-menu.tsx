"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Accordion } from "@base-ui/react/accordion";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { useLang, useT } from "@/components/i18n-provider";
import { LangToggle } from "@/components/lang-toggle";
import type { NavEntry } from "@/lib/site-nav";
import { ContactButtons } from "./contact-buttons";
import { DemoSheet } from "./demo-sheet";
import { LoginSoon } from "./login-soon";

const row = "flex min-h-12 w-full items-center justify-between rounded-2xl px-4 font-heading text-lg font-semibold hover:bg-primary-soft";

/** Full-screen menu for phones/tablets: grouped accordions, language, login, pinned CTAs. */
export function MobileMenu({ entries }: { entries: NavEntry[] }) {
  const t = useT();
  const lang = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label={t("site.nav.openMenu")} className="press grid size-11 place-content-center rounded-full hover:bg-primary-soft lg:hidden">
        <Menu aria-hidden className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-background outline-none transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0">
          <div className="flex items-center justify-between border-b px-4 py-2">
            <Logo lang={lang} />
            <Dialog.Title className="sr-only">{t("site.nav.menu")}</Dialog.Title>
            <Dialog.Close aria-label={t("site.nav.closeMenu")} className="press grid size-11 place-content-center rounded-full hover:bg-muted">
              <X aria-hidden className="size-6" />
            </Dialog.Close>
          </div>
          <nav aria-label={t("site.nav.main")} className="flex-1 overflow-y-auto p-3">
            <Accordion.Root className="grid gap-1">
              {entries.map((e) =>
                "links" in e ? (
                  <Accordion.Item key={e.label}>
                    <Accordion.Header>
                      <Accordion.Trigger className={`group ${row}`}>
                        {e.label}
                        <ChevronDown aria-hidden className="size-5 transition-transform group-data-panel-open:rotate-180" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
                      <ul className="grid gap-1 py-1 pl-4">
                        {e.links.map((l) => (
                          <li key={l.href}>
                            <NextLink
                              href={l.href}
                              onClick={close}
                              aria-current={pathname === l.href ? "page" : undefined}
                              className="flex min-h-11 items-center rounded-xl px-4 font-semibold text-muted-foreground hover:bg-primary-soft aria-[current=page]:text-primary"
                            >
                              {l.label}
                            </NextLink>
                          </li>
                        ))}
                      </ul>
                    </Accordion.Panel>
                  </Accordion.Item>
                ) : (
                  <NextLink key={e.href} href={e.href} onClick={close} aria-current={pathname === e.href ? "page" : undefined} className={`${row} aria-[current=page]:text-primary`}>
                    {e.label}
                  </NextLink>
                ),
              )}
            </Accordion.Root>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t px-1 pt-4">
              <LangToggle />
              <LoginSoon />
            </div>
          </nav>
          <div className="grid gap-3 border-t bg-sun-soft/60 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <DemoSheet size="lg" className="w-full" />
            <ContactButtons lang={lang} kind="general" whatsappLabel={t("site.cta.whatsapp")} callLabel={t("site.cta.call")} size="default" className="[&>a]:flex-1" />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
