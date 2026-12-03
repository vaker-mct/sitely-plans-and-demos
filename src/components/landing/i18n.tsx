import { createContext, useContext, type ReactNode } from "react";
import { pricing, type Lang } from "./pricing";

/** Each language has its own URLs, so pages are server-rendered in the right language. */
export const paths = {
  es: { home: "/", terms: "/terminos", privacy: "/privacidad" },
  en: { home: "/en", terms: "/en/terms", privacy: "/en/privacy" },
} as const;

export type PageKey = keyof (typeof paths)["es"];

function build(lang: Lang) {
  const es = lang === "es";
  const p = pricing[lang];
  return {
    nav: {
      links: es
        ? ["Soluciones", "Proceso", "Planes", "Resultados"]
        : ["Solutions", "Process", "Plans", "Results"],
      cta: es ? "Pedir demo" : "Get a demo",
      openMenu: es ? "Abrir menú" : "Open menu",
      closeMenu: es ? "Cerrar menú" : "Close menu",
      toDark: es ? "Activar modo oscuro" : "Switch to dark mode",
      toLight: es ? "Activar modo claro" : "Switch to light mode",
      switchLang: es ? "English" : "Español",
      switchLangShort: es ? "EN" : "ES",
      home: es ? "Sitely, inicio" : "Sitely, home",
    },
    whatsapp: {
      demo: es ? "Hola Sitely, quiero mi demo gratis." : "Hi Sitely, I'd like my free demo.",
      plan: (name: string) =>
        es ? `Hola Sitely, me interesa el plan ${name}.` : `Hi Sitely, I'm interested in ${name}.`,
    },
    hero: {
      badge: es ? "Diseño web & copywriting" : "Web design & copywriting",
      title: es ? "Tu web es linda. ¿Vende?" : "Your site looks good. Does it sell?",
      lead: es
        ? "Si no vende, hay un motivo. Te lo mostramos en 24hs, con una demo gratis de tu nuevo sitio."
        : "If it doesn't, there's a reason. We'll show you in 24 hours, with a free demo of your new site.",
      cta: es ? "Pedir demo gratis" : "Get a free demo",
      how: es ? "Cómo funciona" : "How it works",
      url: es ? "tunegocio.com" : "yourbusiness.com",
      chip1: es ? ["Velocidad de carga", "Menos de 1 segundo"] : ["Load time", "Under 1 second"],
      chip2: es ? ["Ahora mismo", "Nueva consulta recibida"] : ["Just now", "New enquiry received"],
    },
    metrics: {
      label: es ? "Resultados" : "Results",
      items: es
        ? ["Tiempo activo", "De carga", "Texto que vende"]
        : ["Uptime", "Load time", "Copy that sells"],
    },
    problem: {
      eyebrow: es ? "El problema" : "The problem",
      title: es ? "El 90% de las webs no vende." : "90% of websites don't sell.",
      lead: es ? "No es mala suerte. Son tres errores." : "It isn't bad luck. It's three mistakes.",
      items: es
        ? [
            ["No se entiende", "Tenés 5 segundos. Después se van."],
            ["Carga lento", "Cada segundo de espera te cuesta el 20% de las ventas."],
            ["Habla de vos", "Tu cliente quiere su problema resuelto. No tu historia."],
          ]
        : [
            ["It's unclear", "You have 5 seconds. Then they leave."],
            ["It's slow", "Every second of waiting costs you 20% of your sales."],
            ["It's about you", "Your customer wants their problem solved. Not your story."],
          ],
    },
    guide: {
      quote: es
        ? "No necesitás una agencia. Necesitás resultados."
        : "You don't need an agency. You need results.",
      lead: es ? "Por eso hacemos todo." : "So we do it all.",
      leadStrong: es ? "Un solo equipo, de principio a fin." : "One team, start to finish.",
      items: es
        ? ["Análisis de mercado", "Diseño", "Copywriting", "Mantenimiento"]
        : ["Market research", "Design", "Copywriting", "Maintenance"],
    },
    process: {
      eyebrow: es ? "Proceso" : "Process",
      title: es ? "Tres pasos. Nada más." : "Three steps. That's it.",
      steps: es
        ? [
            ["Demo gratis", "En 24hs ves tu sitio. Sin compromiso."],
            ["Texto y diseño", "Escribimos el mensaje. Construimos una web ultra-rápida."],
            ["Lanzamiento", "Publicamos. Después optimizamos para traerte más clientes."],
          ]
        : [
            ["Free demo", "See your site in 24 hours. No strings."],
            ["Copy and design", "We write the message. We build a very fast site."],
            ["Launch", "We publish. Then we optimise to bring you more customers."],
          ],
    },
    plans: {
      eyebrow: es ? "Planes" : "Plans",
      title: es ? "Dos planes. Precio claro." : "Two plans. Clear pricing.",
      lead: es
        ? `Los dos suman ${p.maintenance} por mes de mantenimiento.`
        : `Both add ${p.maintenance} a month for maintenance.`,
      currency: p.currency,
      maintenancePrice: es
        ? `${p.maintenance} ${p.currency} por mes`
        : `${p.maintenance} ${p.currency} a month`,
      maintenanceSuffix: es ? "de mantenimiento" : "for maintenance",
      maintenanceTitle: es ? "Mantenimiento mensual" : "Monthly maintenance",
      maintenanceItems: es
        ? ["Hosting ultra-rápido", "Soporte 24/7", "Optimizaciones mensuales"]
        : ["Ultra-fast hosting", "24/7 support", "Monthly optimisations"],
      cta: es ? "Quiero este plan" : "I want this plan",
      items: [
        {
          name: es ? "Presencia Express" : "Express Presence",
          tag: es ? "Para empezar" : "To start",
          text: es ? "Una landing. Lista para lanzar." : "One landing page. Ready to launch.",
          price: p.express,
          features: es
            ? ["Landing page", "Google Maps", "Botón directo de contacto", "Optimización móvil"]
            : ["Landing page", "Google Maps", "Direct contact button", "Mobile optimisation"],
          featured: false,
        },
        {
          name: es ? "Sistema Web Completo" : "Complete Web System",
          tag: es ? "Más elegido" : "Most chosen",
          text: es ? "Tu web entera. Hecha para vender." : "Your whole site. Built to sell.",
          price: p.complete,
          features: es
            ? [
                "Web de varias secciones",
                "Google Maps",
                "Copywriting StoryBrand",
                "SEO local",
                "Analítica de conversión",
              ]
            : [
                "Multi-section website",
                "Google Maps",
                "StoryBrand copywriting",
                "Local SEO",
                "Conversion analytics",
              ],
          featured: true,
        },
      ],
    },
    faq: {
      eyebrow: es ? "Preguntas" : "Questions",
      title: es ? "Antes de empezar." : "Before we start.",
      items: es
        ? [
            ["¿Cuánto tarda la demo?", "24hs. Gratis y sin compromiso."],
            ["¿Y el sitio completo?", "Depende del plan. Te damos la fecha junto con la demo."],
            [
              "¿Qué garantía tengo?",
              "Ves tu sitio antes de decidir. Si no te convence, no avanzamos.",
            ],
            ["¿Escribo yo los textos?", "No. Los escribimos nosotros, pensados para vender."],
            [
              "¿Qué incluye el mantenimiento?",
              `Hosting ultra-rápido, soporte 24/7 y optimizaciones mensuales. ${p.maintenance} ${p.currency} por mes, en cualquiera de los dos planes.`,
            ],
          ]
        : [
            ["How long does the demo take?", "24 hours. Free, no strings."],
            ["And the full site?", "It depends on the plan. You get a date along with the demo."],
            [
              "What guarantee do I have?",
              "You see your site before you decide. If you're not convinced, we stop there.",
            ],
            ["Do I write the copy?", "No. We write it, built to sell."],
            [
              "What does maintenance include?",
              `Ultra-fast hosting, 24/7 support and monthly optimisations. ${p.maintenance} ${p.currency} a month, on either plan.`,
            ],
          ],
    },
    footer: {
      title: es ? "Tu demo, en 24hs." : "Your demo, in 24 hours.",
      lead: es
        ? "Gratis. Si no te convence, no avanzamos."
        : "Free. If you're not convinced, we stop there.",
      cta: es ? "Pedir demo gratis" : "Get a free demo",
      terms: es ? "Términos" : "Terms",
      privacy: es ? "Privacidad" : "Privacy",
      back: es ? "Volver al inicio" : "Back to home",
    },
  };
}

export const copy = { es: build("es"), en: build("en") };
export type Copy = ReturnType<typeof build>;

const LangContext = createContext<Lang>("es");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function useCopy() {
  return copy[useContext(LangContext)];
}

/** Path of `page` in the given language. */
export function pathFor(lang: Lang, page: PageKey) {
  return paths[lang][page];
}

export function otherLang(lang: Lang): Lang {
  return lang === "es" ? "en" : "es";
}
