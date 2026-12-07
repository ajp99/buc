import { SiteChrome } from "@/components/site/site-chrome";

export default function PublicSiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
