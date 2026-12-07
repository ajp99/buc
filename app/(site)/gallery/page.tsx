import { GalleryGrid } from "@/components/site/gallery-grid";
import { Illustration } from "@/components/site/illustration";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand } from "@/components/site/section-band";
import { Chip } from "@/components/ui/chip";
import { site } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.gallery.title", "site.gallery.intro", "/gallery");

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ album?: string }> }) {
  const params = await searchParams;
  const t = await getT();
  const album = site.gallery.albums.find((a) => a === params.album);
  const photos = site.gallery.photos.filter((p) => !album || p.album === album);

  return (
    <>
      <PageBanner
        title={t("site.gallery.title")}
        intro={t("site.gallery.intro")}
        crumbs={[{ label: t("site.nav.home"), href: "/" }, { label: t("site.nav.about"), href: "/about" }, { label: t("site.gallery.title") }]}
        illustration="gallery"
        tone="coral"
        crumbsLabel={t("site.breadcrumb")}
      />
      <SectionBand className="grid gap-6">
        <nav aria-label={t("site.gallery.albums")} className="flex flex-wrap gap-2">
          <Chip href="/gallery" active={!album}>{t("site.gallery.all")}</Chip>
          {site.gallery.albums.map((a) => (
            <Chip key={a} href={`/gallery?album=${a}`} active={album === a}>{t(`site.gallery.album.${a}`)}</Chip>
          ))}
        </nav>
        {photos.length ? (
          <GalleryGrid photos={photos} />
        ) : (
          <div className="grid justify-items-center gap-3 py-8 text-center">
            <Illustration name="empty" tone="sky" className="w-48" />
            <p className="text-muted-foreground">{t("site.gallery.none")}</p>
          </div>
        )}
      </SectionBand>
    </>
  );
}
