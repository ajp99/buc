import Link from "next/link";
import { Home } from "lucide-react";
import { Illustration } from "@/components/site/illustration";
import { SiteChrome } from "@/components/site/site-chrome";
import { buttonVariants } from "@/components/ui/button";
import { getT } from "@/lib/i18n-server";

export default async function NotFound() {
  const t = await getT();
  return (
    <SiteChrome demoBand={false}>
      <section className="mx-auto grid max-w-xl justify-items-center gap-4 px-4 py-16 text-center">
        <Illustration name="not-found" tone="sun" className="w-full max-w-sm" />
        <h1 className="text-3xl">{t("site.errors.notFoundTitle")}</h1>
        <p className="text-lg text-muted-foreground">{t("site.errors.notFoundText")}</p>
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          <Home aria-hidden />
          {t("site.errors.goHome")}
        </Link>
      </section>
    </SiteChrome>
  );
}
