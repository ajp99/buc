import type { Metadata } from "next";
import { Hind, Poppins } from "next/font/google";
import { I18nProvider } from "@/components/i18n-provider";
import { site } from "@/content/site";
import { getLang } from "@/lib/i18n-server";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

// Both families cover Devanagari; Hindi glyph files only download when Hindi text is shown (unicode-range).
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "devanagari"],
  weight: ["600", "700"],
});

const hind = Hind({
  variable: "--font-hind",
  subsets: ["latin", "devanagari"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.brand.name.en, template: `%s · ${site.brand.name.en}` },
  description: site.hero.subtitle.en,
  openGraph: { type: "website", siteName: site.brand.name.en, locale: "en_IN" },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <body
        className={`${poppins.variable} ${hind.variable} antialiased`}
      >
        <I18nProvider lang={lang}>{children}</I18nProvider>
      </body>
    </html>
  );
}
