import { pick, site } from "@/content/site";
import { whatsappChatUrl } from "@/lib/whatsapp";

export type WhatsappKind = keyof typeof site.whatsappMessages;

export function telHref(phone = site.contact.phone): string {
  return `tel:+91${phone}`;
}

/** "9507839747" → "+91 95078 39747" */
export function formatPhone(phone = site.contact.phone): string {
  return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function whatsappHref(kind: WhatsappKind, lang: string): string {
  return whatsappChatUrl(site.contact.whatsapp, pick(lang, site.whatsappMessages[kind]));
}
