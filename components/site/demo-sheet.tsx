"use client";

import { CalendarHeart } from "lucide-react";
import { useLang, useT } from "@/components/i18n-provider";
import { buttonVariants } from "@/components/ui/button";
import { ContactButtons } from "./contact-buttons";
import { Sheet } from "./sheet";

type Variant = "default" | "sunny" | "outline";

/** "Book demo" → sheet with WhatsApp + Call (no form in Phase 1). */
export function DemoSheet({
  variant = "default",
  size = "default",
  short,
  className,
}: {
  variant?: Variant;
  size?: "default" | "lg" | "sm";
  short?: boolean;
  className?: string;
}) {
  const t = useT();
  const lang = useLang();
  return (
    <Sheet
      title={t("site.demo.title")}
      description={t("site.demo.text")}
      trigger={
        <button type="button" className={buttonVariants({ variant, size, className })}>
          <CalendarHeart aria-hidden />
          {t(short ? "site.cta.bookDemoShort" : "site.cta.bookDemo")}
        </button>
      }
    >
      <ContactButtons lang={lang} kind="demo" whatsappLabel={t("site.cta.whatsapp")} callLabel={t("site.cta.call")} className="[&>a]:flex-1" />
    </Sheet>
  );
}
