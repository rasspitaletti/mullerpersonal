import { site } from "@/config/site";

/** Link de WhatsApp com mensagem. Sem número configurado, cai no link oficial da bio. */
export function whatsappHref(message: string = site.whatsapp.defaultMessage): string {
  const n = site.whatsapp.number.replace(/\D/g, "");
  if (n) return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
  return site.whatsapp.officialLink;
}

export const hasWhatsappNumber = () => site.whatsapp.number.replace(/\D/g, "").length >= 10;

/**
 * Abre o WhatsApp com a mensagem. Sem número, o link oficial não aceita texto:
 * copiamos a mensagem para a área de transferência antes de abrir.
 * Retorna true se a mensagem foi copiada.
 */
export async function openWhatsapp(message: string): Promise<boolean> {
  let copied = false;
  if (!hasWhatsappNumber()) {
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
    } catch {}
  }
  window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  return copied;
}
