import { Check, EyeOff, Megaphone, Timer } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "./contact";
import { maintenance, plans } from "./plans-data";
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
      <p className="text-xs tracking-[0.22em] text-muted-foreground uppercase">{eyebrow}</p>
      <h2 className="mt-4 text-4xl leading-[1.08] font-semibold tracking-tighter text-balance text-foreground sm:text-6xl">
        {title}
      </h2>
      {lead ? (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}

const metricLabel = "text-xs tracking-[0.18em] text-muted-foreground uppercase";
const metricValue = "text-4xl font-semibold tracking-tighter text-foreground sm:text-5xl";

/* ---------- Resultados ---------- */
export function TrustBand() {
  return (
    <section id="resultados" aria-label="Resultados" className="scroll-mt-28 px-4 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="glass grid divide-y divide-border rounded-3xl shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex flex-col-reverse gap-2 px-6 py-8 text-center">
            <dt className={metricLabel}>Tiempo activo</dt>
            <dd className={metricValue}>
              +<CountUp value={99.8} decimals={1} />%
            </dd>
          </div>
          <div className="flex flex-col-reverse gap-2 px-6 py-8 text-center">
            <dt className={metricLabel}>De carga</dt>
            <dd className={metricValue}>Sub-1s</dd>
          </div>
          <div className="flex flex-col-reverse gap-2 px-6 py-8 text-center">
            <dt className={metricLabel}>Texto que vende</dt>
            <dd className={metricValue}>
              <CountUp value={100} />%
            </dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}

/* ---------- El problema ---------- */
const problems = [
  {
    icon: EyeOff,
    title: "No se entiende",
    text: "Tenés 5 segundos. Después se van.",
  },
  {
    icon: Timer,
    title: "Carga lento",
    text: "Cada segundo de espera te cuesta el 20% de las ventas.",
  },
  {
    icon: Megaphone,
    title: "Habla de vos",
    text: "Tu cliente quiere su problema resuelto. No tu historia.",
  },
];

export function Problem() {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="El problema"
          title="El 90% de las webs no vende."
          lead="No es mala suerte. Son tres errores."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="glass lift h-full rounded-3xl p-7 shadow-soft">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-foreground">
                  <p.icon className="size-5" />
                </span>
                <p className="mt-6 text-xs tracking-[0.18em] text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- El guía ---------- */
const capabilities = ["Análisis de mercado", "Diseño", "Copywriting", "Mantenimiento"];

export function Guide() {
  return (
    <section id="soluciones" className="scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl bg-card p-8 shadow-soft sm:p-12">
            <p className="text-xs tracking-[0.22em] text-muted-foreground uppercase">Sitely</p>
            <blockquote className="mt-10 text-3xl leading-[1.1] font-semibold tracking-tighter text-balance text-foreground sm:text-5xl">
              No necesitás una agencia. Necesitás resultados.
            </blockquote>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass flex h-full flex-col justify-between rounded-3xl p-8 shadow-soft sm:p-12">
            <p className="text-xl leading-relaxed text-pretty text-muted-foreground sm:text-2xl">
              Por eso hacemos todo.{" "}
              <span className="text-foreground">Un solo equipo, de principio a fin.</span>
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {capabilities.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm text-foreground"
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

/* ---------- Proceso ---------- */
const steps = [
  { title: "Demo gratis", text: "En 24hs ves tu sitio. Sin compromiso." },
  { title: "Texto y diseño", text: "Escribimos el mensaje. Construimos una web ultra-rápida." },
  { title: "Lanzamiento", text: "Publicamos. Después optimizamos para traerte más clientes." },
];

export function Process() {
  return (
    <section id="proceso" className="scroll-mt-12 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Proceso" title="Tres pasos. Nada más." />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="lift h-full rounded-3xl bg-card p-8 shadow-soft">
                  <span className="bg-gradient-primary bg-clip-text text-6xl font-semibold tracking-tighter text-transparent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Planes ---------- */
export function Plans() {
  return (
    <section id="planes" className="scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Planes"
          title="Dos planes. Precio claro."
          lead={`Los dos suman ${maintenance.price} por mes de mantenimiento.`}
        />
        <div className="mt-14 grid items-stretch gap-5 md:grid-cols-2">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="h-full">
              <article
                className={cn(
                  "lift flex h-full flex-col rounded-3xl p-8 shadow-soft",
                  p.featured ? "bg-ink text-ink-foreground shadow-lift" : "glass text-foreground",
                )}
              >
                <span
                  className={cn(
                    "self-start rounded-full px-3 py-1 text-[11px] tracking-[0.14em] uppercase",
                    p.featured ? "bg-ink-foreground text-ink" : "bg-muted text-muted-foreground",
                  )}
                >
                  {p.tag}
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.name}</h3>
                <p
                  className={cn(
                    "mt-2 leading-relaxed",
                    p.featured ? "text-ink-foreground/70" : "text-muted-foreground",
                  )}
                >
                  {p.text}
                </p>

                <p className="mt-8 flex items-baseline gap-2">
                  <span className="text-5xl leading-none font-semibold tracking-tighter sm:text-6xl">
                    {p.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      p.featured ? "text-ink-foreground/60" : "text-muted-foreground",
                    )}
                  >
                    ARS
                  </span>
                </p>
                <p
                  className={cn(
                    "mt-3 text-sm",
                    p.featured ? "text-ink-foreground/70" : "text-muted-foreground",
                  )}
                >
                  +{" "}
                  <span
                    className={cn(
                      "font-semibold",
                      p.featured ? "text-ink-foreground" : "text-foreground",
                    )}
                  >
                    {maintenance.price} ARS por mes
                  </span>{" "}
                  de mantenimiento
                </p>

                <ul className="mt-8 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div
                  className={cn(
                    "mt-8 flex-1 border-t pt-6",
                    p.featured ? "border-ink-foreground/15" : "border-border",
                  )}
                >
                  <p
                    className={cn(
                      "text-[11px] tracking-[0.18em] uppercase",
                      p.featured ? "text-ink-foreground/60" : "text-muted-foreground",
                    )}
                  >
                    Mantenimiento mensual
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {maintenance.includes.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                        <Check className="mt-0.5 size-4 shrink-0 text-success" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappUrl(`Hola Sitely, me interesa el plan ${p.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-10 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-0.5",
                    p.featured
                      ? "bg-ink-foreground text-ink hover:bg-ink-foreground/90"
                      : "bg-primary text-primary-foreground hover:bg-primary-glow",
                  )}
                >
                  Quiero este plan
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Preguntas ---------- */
const faqs = [
  { q: "¿Cuánto tarda la demo?", a: "24hs. Gratis y sin compromiso." },
  { q: "¿Y el sitio completo?", a: "Depende del plan. Te damos la fecha junto con la demo." },
  {
    q: "¿Qué garantía tengo?",
    a: "Ves tu sitio antes de decidir. Si no te convence, no avanzamos.",
  },
  { q: "¿Escribo yo los textos?", a: "No. Los escribimos nosotros, pensados para vender." },
  {
    q: "¿Qué incluye el mantenimiento?",
    a: `Hosting ultra-rápido, soporte 24/7 y optimizaciones mensuales. ${maintenance.price} ARS por mes, en cualquiera de los dos planes.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-12 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Preguntas" title="Antes de empezar." />
        <Reveal delay={100} className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f) => (
              <AccordionItem
                key={f.q}
                value={f.q}
                className="glass rounded-2xl border-b-0 px-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-foreground hover:no-underline sm:text-lg">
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
