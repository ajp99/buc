import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { PlaceholderBadge, TILE_TONES } from "@/components/site/blocks";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand, SectionHeading } from "@/components/site/section-band";
import { Chip } from "@/components/ui/chip";
import { pick, site } from "@/content/site";
import { getLang, getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";
import { courseHref } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

function findCourse(param: string) {
  const n = Number(/^std-(\d+)$/.exec(param)?.[1]);
  return site.courses.standards.find((c) => c.std === n);
}

export async function generateMetadata({ params }: { params: Promise<{ std: string }> }) {
  const course = findCourse((await params).std);
  if (!course) return {};
  return pageMetadata("site.nav.std", "site.courses.stdIntro", courseHref(course.std), { n: course.std });
}

export default async function CoursePage({ params }: { params: Promise<{ std: string }> }) {
  const course = findCourse((await params).std);
  if (!course) notFound();
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const title = t("site.nav.std", { n: course.std });

  return (
    <>
      <PageBanner
        title={title}
        intro={t("site.courses.stdIntro", { n: course.std })}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.courses.title"), href: "/courses" }, { label: title }]}
        illustration="courses"
        tone="sky"
        crumbsLabel={t("site.breadcrumb")}
      />

      <SectionBand className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <h2 className="text-2xl">{t("site.courses.subjects")}</h2>
            {course.placeholder && <PlaceholderBadge t={t} />}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {course.subjects.map((s, i) => (
              <li key={s.en} className={cn("flex min-h-14 items-center gap-3 rounded-2xl px-4 font-heading font-semibold", TILE_TONES[i % TILE_TONES.length])}>
                <BookOpen aria-hidden className="size-5 text-primary" />
                {pick(lang, s)}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted-foreground">
            <span className="font-semibold text-foreground">{t("site.courses.board")}: </span>
            {pick(lang, site.courses.board)}
          </p>
        </div>
        <div>
          <SectionHeading title={t("site.courses.getTitle")} />
          <ul className="-mt-4 grid gap-3">
            {site.courses.whatStudentsGet.map((g) => (
              <li key={g.en} className="flex items-start gap-3 text-lg">
                <CheckCircle2 aria-hidden className="mt-1 size-5 shrink-0 text-leaf" />
                {pick(lang, g)}
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>

      <SectionBand tint="primary">
        <h2 className="mb-4 text-xl">{t("site.courses.otherStd")}</h2>
        <div className="flex flex-wrap gap-2">
          {site.courses.standards.map((c) => (
            <Chip key={c.std} href={courseHref(c.std)} active={c.std === course.std}>
              {t("site.nav.std", { n: c.std })}
            </Chip>
          ))}
          <Link href="/courses" className="flex min-h-11 items-center px-3 font-semibold text-primary hover:underline">
            {t("site.nav.allCourses")}
          </Link>
        </div>
      </SectionBand>
    </>
  );
}
