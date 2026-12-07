import { MessageCircle, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { telHref, whatsappHref, type WhatsappKind } from "@/lib/contact";
import { cn } from "@/lib/utils";

/** WhatsApp (prefilled) + Call side by side — the Phase 1 stand-in for every form (spec §11.1). */
export function ContactButtons({
  lang,
  kind,
  whatsappLabel,
  callLabel,
  size = "lg",
  className,
}: {
  lang: string;
  kind: WhatsappKind;
  whatsappLabel: string;
  callLabel: string;
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={whatsappHref(kind, lang)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "whatsapp", size })}>
        <MessageCircle aria-hidden />
        {whatsappLabel}
      </a>
      <a href={telHref()} className={buttonVariants({ variant: "outline", size })}>
        <Phone aria-hidden />
        {callLabel}
      </a>
    </div>
  );
}
