import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/contact";
import { getLang, getT } from "@/lib/i18n-server";

export async function FloatingWhatsapp() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <a
      href={whatsappHref("general", lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("site.cta.floatingWhatsapp")}
      className="press fixed right-4 bottom-6 z-40 grid size-14 place-content-center rounded-full bg-whatsapp text-white shadow-lg shadow-whatsapp/40 ring-4 ring-background sm:right-6"
    >
      <MessageCircle aria-hidden className="size-7" />
    </a>
  );
}
