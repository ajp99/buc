"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useLang, useT } from "@/components/i18n-provider";
import { setLanguage } from "@/lib/actions/language";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** `compact`: small EN | हि segmented switch for tight headers. */
export function LangToggle({ compact }: { compact?: boolean }) {
  const lang = useLang();
  const t = useT();
  const [pending, startTransition] = useTransition();

  if (compact) {
    return (
      <div role="group" aria-label={t("common.language")} className="inline-flex rounded-full bg-muted p-1">
        {LANGS.map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={code === lang}
            aria-label={t(code === "en" ? "common.english" : "common.hindi")}
            disabled={pending}
            onClick={() => startTransition(() => setLanguage(code))}
            className={cn(
              "press h-9 min-h-0 min-w-10 rounded-full px-2.5 font-heading text-sm font-semibold transition-colors",
              code === lang ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {code === "en" ? "EN" : "हि"}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div role="group" aria-label={t("common.language")} className="inline-flex gap-1">
      {LANGS.map((code) => (
        <Button
          key={code}
          type="button"
          size="sm"
          variant={code === lang ? "default" : "outline"}
          aria-pressed={code === lang}
          disabled={pending}
          onClick={() => startTransition(() => setLanguage(code))}
        >
          {t(code === "en" ? "common.english" : "common.hindi")}
        </Button>
      ))}
    </div>
  );
}
