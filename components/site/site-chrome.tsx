import { BackToTop } from "./back-to-top";
import { CursorRing } from "./cursor-ring";
import { DemoBand } from "./demo-band";
import { FloatingWhatsapp } from "./floating-whatsapp";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Header, demo band, footer and floating buttons shared by every public page (and the 404). */
export function SiteChrome({ children, demoBand = true }: { children: React.ReactNode; demoBand?: boolean }) {
  return (
    <div className="site-cursor">
      <SiteHeader />
      <main id="main">{children}</main>
      {demoBand && <DemoBand />}
      <SiteFooter />
      <FloatingWhatsapp />
      <BackToTop />
      <CursorRing />
    </div>
  );
}
