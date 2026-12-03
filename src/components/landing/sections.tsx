import { Check, EyeOff, Megaphone, Timer } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "./contact";
import { CountUp, Reveal } from "./reveal";

function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-balance text-foreground sm:text-5xl">
        {title}
      </h2>
      {lead ? (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">{lead}</p>
      ) : null}
    </Reveal>
  );
}

/* ---------- C. Confianza y métricas ---------- */
export function TrustBand() {
  return (
    <section id="casos" aria-label="Métricas" className="scroll-mt-28 px-4 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="glass grid divide-y divide-border rounded-3xl shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex flex-col-reverse gap-1 px-6 py-8 text-center">
            <dt className="text-sm font-medium text-muted-foreground">Tiempo de Actividad</dt>
            <dd className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              +<CountUp value={99.8} decimals={1} />%
            </dd>
          </div>
          <div className="flex flex-col-reverse gap-1 px-6 py-8 text-center">
            <dt className="text-sm font-medium text-muted-foreground">Velocidad de Carga</dt>
            <dd className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Sub-1s
            </dd>
          </div>
          <div className="flex flex-col-reverse gap-1 px-6 py-8 text-center">
            <dt className="text-sm font-medium text-muted-foreground">
              Copywriting Orientado a Ventas
            </dt>
            <dd className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              <CountUp value={100} />%
            </dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}

/* ---------- D. El problema ---------- */
const problems = [
  {
    icon: EyeOff,
    title: "Falta de Claridad",
    text: "El cliente no entiende qué hacés en los primeros 5 segundos.",
  },
  {
    icon: Timer,
    title: "Carga Lenta",
    text: "Cada segundo de demora destruye el 20% de tus conversiones.",
  },
  {
    icon: Megaphone,
    title: "Mensaje Egocéntrico",
    text: "Hablar de la empresa en lugar de resolver el dolor del cliente.",
  },
];

export function Problem() {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="El problema"
          title="El 90% de los sitios web son hermosos, pero no generan ventas."
          lead="Por qué las webs tradicionales fallan."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="glass lift h-full rounded-3xl p-7 shadow-soft">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-foreground">
                  <p.icon className="size-5" />
                </span>
                <p className="mt-6 text-sm font-medium text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- E. El guía ---------- */
const capabilities = [
  "Análisis de mercado",
  "Diseño",
  "Redactado persuasivo",
  "Mantenimiento continuo",
];

export function Guide() {
  return (
    <section id="soluciones" className="scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl bg-card p-8 shadow-soft sm:p-12">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              Sobre Sitely
            </p>
            <blockquote className="mt-8 text-2xl leading-snug font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              Entendemos el valor de tu tiempo y tu presupuesto. No necesitas una agencia
              burocrática; necesitas resultados claros.
            </blockquote>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass flex h-full flex-col justify-between rounded-3xl p-8 shadow-soft sm:p-12">
            <p className="text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
              En Sitely creamos{" "}
              <strong className="font-semibold text-foreground">
                arquitecturas digitales completas
              </strong>
              : desde el análisis de mercado hasta el diseño, redactado persuasivo y mantenimiento
              continuo.
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {capabilities.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm font-medium text-foreground"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                    <Check className="size-3.5" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- F. El plan de 3 pasos ---------- */
const steps = [
  {
    title: "Diagnóstico y Demo Gratis",
    text: "Preparamos una maqueta previa sin compromiso en 24hs.",
  },
  {
    title: "Arquitectura & Copywriting",
    text: "Redactamos el mensaje y construimos una web ultra-rápida.",
  },
  {
    title: "Lanzamiento & Crecimiento",
    text: "Publicamos tu sitio y optimizamos la captación de clientes.",
  },
];

export function Process() {
  return (
    <section id="proceso" className="scroll-mt-12 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Nuestro proceso" title="Un plan de 3 pasos, cero fricción." />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="lift h-full rounded-3xl bg-card p-8 shadow-soft">
                  <span className="bg-gradient-primary bg-clip-text text-6xl font-bold tracking-tighter text-transparent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- G. Planes ---------- */
const plans = [
  {
    name: "Presencia Express",
    tag: "Para empezar",
    text: "Ideal para landing pages o lanzamientos rápidos.",
    price: "$100.000",
    period: "ARS · pago único",
    features: [
      "Landing page lista para lanzar",
      "Ubicación en Google Maps",
      "Botón directo de contacto",
      "Optimización móvil",
    ],
    featured: false,
  },
  {
    name: "Sistema Web Completo",
    tag: "Más Elegido",
    text: "Tu web corporativa o B2B, pensada de punta a punta para convertir.",
    price: "$250.000",
    period: "ARS · pago único",
    features: [
      "Web corporativa / B2B de varias secciones",
      "Ubicación en Google Maps",
      "Copywriting StoryBrand completo",
      "SEO local",
      "Analítica de conversión",
    ],
    featured: true,
  },
  {
    name: "Continuidad & Mantenimiento",
    tag: "Suscripción",
    text: "Tu sitio siempre rápido, cuidado y mejorando mes a mes.",
    price: "$50.000",
    period: "ARS · por mes",
    features: ["Hosting ultra-rápido", "Soporte prioritario 24/7", "Optimizaciones mensuales"],
    featured: false,
  },
];

export function Plans() {
  return (
    <section id="planes" className="scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Planes"
          title="Un plan para cada etapa de tu negocio."
          lead="Empezá con lo justo y crecé cuando lo necesites."
        />
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="h-full">
              <article
                className={cn(
                  "lift flex h-full flex-col rounded-3xl p-8 shadow-soft",
                  p.featured
                    ? "bg-foreground text-background shadow-lift lg:-my-4 lg:py-12"
                    : "glass text-foreground",
                )}
              >
                <span
                  className={cn(
                    "self-start rounded-full px-3 py-1 text-xs font-semibold",
                    p.featured ? "bg-background text-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  {p.tag}
                </span>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{p.name}</h3>
                <p
                  className={cn(
                    "mt-3 leading-relaxed",
                    p.featured ? "text-background/70" : "text-muted-foreground",
                  )}
                >
                  {p.text}
                </p>
                <p className="mt-7 flex flex-col gap-1">
                  <span className="text-5xl leading-none font-bold tracking-tight">{p.price}</span>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      p.featured ? "text-background/60" : "text-muted-foreground",
                    )}
                  >
                    {p.period}
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl(`Hola Sitely, me interesa el plan ${p.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-10 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5",
                    p.featured
                      ? "bg-background text-foreground hover:bg-background/90"
                      : "bg-primary text-primary-foreground hover:bg-primary-glow",
                  )}
                >
                  Empezar con este plan
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- H. Preguntas frecuentes ---------- */
const faqs = [
  {
    q: "¿Cuánto tarda la demo?",
    a: "En 24hs recibís una maqueta previa de tu sitio. Es gratis y sin compromiso.",
  },
  {
    q: "¿En cuánto tiempo está listo el sitio completo?",
    a: "Depende del plan y de la cantidad de secciones. Junto con tu demo te confirmamos una fecha de entrega concreta antes de empezar.",
  },
  {
    q: "¿Qué garantía tengo?",
    a: "Ves cómo quedaría tu sitio antes de decidir: la demo no tiene costo ni compromiso, y solo avanzamos si te convence.",
  },
  {
    q: "¿Cómo es el proceso de trabajo?",
    a: "Son tres pasos: diagnóstico y demo gratis, arquitectura y copywriting, y por último lanzamiento y crecimiento. Vos aprobás cada etapa.",
  },
  {
    q: "¿Tengo que escribir yo los textos?",
    a: "No. Redactamos el mensaje de tu sitio con copywriting orientado a ventas, para que tus visitantes entiendan rápido qué hacés y por qué elegirte.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: "Con el plan Continuidad & Mantenimiento nos ocupamos del hosting, el soporte prioritario 24/7 y las optimizaciones mensuales.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-12 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Todo lo que querés saber antes de empezar."
        />
        <Reveal delay={100} className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f) => (
              <AccordionItem
                key={f.q}
                value={f.q}
                className="glass rounded-2xl border-b-0 px-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline sm:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
