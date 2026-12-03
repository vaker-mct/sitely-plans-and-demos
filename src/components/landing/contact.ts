/** WhatsApp number that receives every demo and plan request (digits only, country code first). */
const WHATSAPP_NUMBER = "5491135588023";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
