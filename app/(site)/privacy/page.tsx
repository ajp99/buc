import { LegalPage } from "@/components/site/legal-page";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.privacy.title", "site.privacy.intro", "/privacy");

export default function PrivacyPage() {
  return <LegalPage titleKey="site.privacy.title" introKey="site.privacy.intro" sections={privacy} />;
}
