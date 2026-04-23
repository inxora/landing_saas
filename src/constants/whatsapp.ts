/** Número INXORA (Perú), sin + ni espacios, para enlaces wa.me */
export const INXORA_WHATSAPP_E164 = '51913087207';

export function inxoraWhatsAppUrl(message: string): string {
  const text = message.trim();
  return `https://wa.me/${INXORA_WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
}
