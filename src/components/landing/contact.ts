/** WhatsApp number that receives every demo and plan request (digits only, country code first). */
const WHATSAPP_NUMBER = "5491135588023";

export const DEMO_MESSAGE = "Hola Sitely, quiero mi demo gratis.";

export function whatsappUrl(message: string = DEMO_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
