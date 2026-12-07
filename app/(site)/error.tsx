"use client";

import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";
import { useT } from "@/components/i18n-provider";
import { Illustration } from "@/components/site/illustration";
import { Button, buttonVariants } from "@/components/ui/button";

export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  return (
    <section className="mx-auto grid max-w-xl justify-items-center gap-4 px-4 py-16 text-center">
      <Illustration name="error" tone="coral" className="w-full max-w-sm" />
      <h1 className="text-3xl">{t("site.errors.errorTitle")}</h1>
      <p className="text-lg text-muted-foreground">{t("site.errors.errorText")}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={reset}>
          <RotateCcw aria-hidden />
          {t("site.errors.retry")}
        </Button>
        <Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <Home aria-hidden />
          {t("site.errors.goHome")}
        </Link>
      </div>
    </section>
  );
}
