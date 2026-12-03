import type { Lang } from "./pricing";

export type LegalDoc = "terms" | "privacy";

type Doc = { title: string; updated: string; intro: string; sections: [string, string][] };

/** Short on purpose: plain-language drafts that match what the site actually does. */
export const legal: Record<Lang, Record<LegalDoc, Doc>> = {
  es: {
    terms: {
      title: "Términos",
      updated: "Actualizado en diciembre de 2026",
      intro: "Lo esencial sobre cómo trabajamos. Corto y claro.",
      sections: [
        [
          "Quiénes somos",
          "Sitely es una agencia de diseño web y copywriting. Nos contactás por WhatsApp.",
        ],
        ["La demo", "Es gratis y sin compromiso. Pedirla no te obliga a contratar nada."],
        [
          "Planes y precios",
          "Los precios publicados son los vigentes. El mantenimiento se cobra por mes en los dos planes. Vale el precio acordado al momento de contratar.",
        ],
        ["Pagos", "Las condiciones de pago se acuerdan por escrito antes de empezar."],
        [
          "Tu contenido y tu sitio",
          "Lo que nos das sigue siendo tuyo. El sitio terminado es tuyo una vez pagado.",
        ],
        [
          "Resultados",
          "Trabajamos para que tu web venda más, pero no podemos garantizar una cifra de ventas.",
        ],
        ["Cambios", "Si modificamos estos términos, publicamos la nueva versión en esta página."],
        ["Ley aplicable", "Estos términos se rigen por las leyes de la República Argentina."],
      ],
    },
    privacy: {
      title: "Privacidad",
      updated: "Actualizado en diciembre de 2026",
      intro: "Guardamos lo mínimo. Te contamos qué y para qué.",
      sections: [
        [
          "Qué no pedimos",
          "Este sitio no tiene formularios ni cuentas. No te pedimos datos para navegar.",
        ],
        [
          "WhatsApp",
          "Si nos escribís, recibimos tu número y tu mensaje. Los usamos solo para responderte y trabajar con vos. WhatsApp aplica además su propia política.",
        ],
        [
          "En tu dispositivo",
          "Guardamos una sola preferencia: si elegiste modo claro u oscuro. No usamos cookies de publicidad ni de seguimiento.",
        ],
        [
          "Terceros",
          "Las tipografías se cargan desde Google Fonts y el sitio está alojado en un proveedor externo. Ambos pueden registrar datos técnicos, como tu dirección IP.",
        ],
        ["No vendemos datos", "No vendemos ni compartimos tu información con fines comerciales."],
        [
          "Tus derechos",
          "Podés pedirnos ver, corregir o borrar tus datos. Escribinos por WhatsApp.",
        ],
      ],
    },
  },
  en: {
    terms: {
      title: "Terms",
      updated: "Updated December 2026",
      intro: "The essentials of how we work. Short and clear.",
      sections: [
        ["Who we are", "Sitely is a web design and copywriting agency. You reach us on WhatsApp."],
        ["The demo", "It's free, with no strings. Asking for one doesn't commit you to anything."],
        [
          "Plans and prices",
          "The published prices are the current ones. Maintenance is charged monthly on both plans. The price agreed when you hire us is the one that applies.",
        ],
        ["Payments", "Payment terms are agreed in writing before we start."],
        [
          "Your content and your site",
          "What you give us stays yours. The finished site is yours once it's paid for.",
        ],
        ["Results", "We work to make your site sell more, but we can't guarantee a sales figure."],
        ["Changes", "If we change these terms, we publish the new version on this page."],
        ["Governing law", "These terms are governed by the laws of the Argentine Republic."],
      ],
    },
    privacy: {
      title: "Privacy",
      updated: "Updated December 2026",
      intro: "We keep the minimum. Here's what, and why.",
      sections: [
        [
          "What we don't ask for",
          "This site has no forms and no accounts. You don't give us any data to browse it.",
        ],
        [
          "WhatsApp",
          "If you message us, we receive your number and your message. We use them only to reply and work with you. WhatsApp also applies its own policy.",
        ],
        [
          "On your device",
          "We store one preference: whether you chose light or dark mode. We use no advertising or tracking cookies.",
        ],
        [
          "Third parties",
          "Fonts load from Google Fonts and the site is hosted by an external provider. Both may log technical data, such as your IP address.",
        ],
        ["We don't sell data", "We don't sell or share your information for commercial purposes."],
        [
          "Your rights",
          "You can ask us to see, correct or delete your data. Message us on WhatsApp.",
        ],
      ],
    },
  },
};
