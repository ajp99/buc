import "server-only";
import type { Metadata } from "next";
import { pick, site } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Title + description + canonical/OG for a public page, in the visitor's language. */
export async function pageMetadata(titleKey: string, descKey: string, path: string, vars?: Record<string, number>): Promise<Metadata> {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const title = t(titleKey, vars);
  const description = t(descKey, vars);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · ${pick(lang, site.brand.name)}`, description, url: path },
  };
}
