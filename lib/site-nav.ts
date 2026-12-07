import { STANDARDS } from "@/content/site";

export type NavLink = { href: string; label: string };
export type NavEntry = NavLink | { label: string; links: NavLink[] };

type T = (key: string, vars?: Record<string, string | number>) => string;

export const courseHref = (std: number) => `/courses/std-${std}`;

/** Header / mobile-menu structure (spec §2.1). */
export function siteNav(t: T): NavEntry[] {
  return [
    { href: "/", label: t("site.nav.home") },
    {
      label: t("site.nav.about"),
      links: [
        { href: "/about", label: t("site.nav.aboutUs") },
        { href: "/gallery", label: t("site.nav.gallery") },
        { href: "/careers", label: t("site.nav.careers") },
      ],
    },
    {
      label: t("site.nav.courses"),
      links: [
        { href: "/courses", label: t("site.nav.allCourses") },
        ...STANDARDS.map((n) => ({ href: courseHref(n), label: t("site.nav.std", { n }) })),
      ],
    },
    {
      label: t("site.nav.admissions"),
      links: [
        { href: "/admissions", label: t("site.nav.howToJoin") },
        { href: "/faq", label: t("site.nav.faq") },
        { href: "/resources", label: t("site.nav.resources") },
      ],
    },
    { href: "/notices", label: t("site.nav.notices") },
    { href: "/contact", label: t("site.nav.contact") },
  ];
}
