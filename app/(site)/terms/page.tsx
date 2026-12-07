import { LegalPage } from "@/components/site/legal-page";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("site.terms.title", "site.terms.intro", "/terms");

export default function TermsPage() {
  return <LegalPage titleKey="site.terms.title" introKey="site.terms.intro" sections={terms} />;
}
