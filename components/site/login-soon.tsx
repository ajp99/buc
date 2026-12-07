"use client";

import { LogIn } from "lucide-react";
import { useLang, useT } from "@/components/i18n-provider";
import { buttonVariants } from "@/components/ui/button";
import { ContactButtons } from "./contact-buttons";
import { Illustration } from "./illustration";
import { Sheet } from "./sheet";

/** Phase 1 Login button: explains the student app is coming. */
export function LoginSoon({ className }: { className?: string }) {
  const t = useT();
  const lang = useLang();
  return (
    <Sheet
      title={t("site.login.soonTitle")}
      description={t("site.login.soonText")}
      trigger={
        <button type="button" className={buttonVariants({ variant: "ghost", className })}>
          <LogIn aria-hidden />
          {t("site.login.button")}
        </button>
      }
    >
      <Illustration name="coming-soon" tone="sky" className="mx-auto w-56" />
      <ContactButtons lang={lang} kind="general" whatsappLabel={t("site.cta.whatsapp")} callLabel={t("site.cta.call")} size="default" className="[&>a]:flex-1" />
    </Sheet>
  );
}
