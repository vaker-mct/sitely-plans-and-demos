import { Check, EyeOff, Megaphone, Timer } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "./contact";
import { useCopy } from "./i18n";
import { CountUp, Reveal } from "./reveal";

const eyebrowClass = "text-[11px] tracking-[0.24em] text-muted-foreground uppercase";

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
    <div className="mx-auto max-w-3xl text-center">
      <Reveal>
        <p className={eyebrowClass}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="mt-4 text-4xl leading-[1.06] font-medium tracking-tighter text-balance text-foreground sm:text-6xl">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={180}>
          <p className="mt-5 text-lg leading-relaxed font-light text-pretty text-muted-foreground sm:text-xl">
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

const metricValue = "text-4xl font-medium tracking-tighter text-foreground sm:text-5xl";

/* ---------- Resultados ---------- */
export function TrustBand() {
  const t = useCopy().metrics;
  const values = [
    <>
      +<CountUp value={99.8} decimals={1} />%
    </>,
    "Sub-1s",
    <>
      <CountUp value={100} />%
    </>,
  ];
  return (
    <section id="resultados" aria-label={t.label} className="scroll-mt-28 px-4 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="glass grid divide-y divide-border rounded-3xl shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {t.items.map((label, i) => (
            <Reveal key={label} delay={150 + i * 120}>
              <div className="flex flex-col-reverse gap-2 px-6 py-8 text-center">
                <dt className={eyebrowClass}>{label}</dt>
                <dd className={metricValue}>{values[i]}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* ---------- El problema ---------- */
const problemIcons = [EyeOff, Timer, Megaphone];

export function Problem() {
  const t = useCopy().problem;
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.items.map(([title, text], i) => {
            const Icon = problemIcons[i] ?? EyeOff;
            return (
              <Reveal key={title} delay={i * 110}>
                <article className="glass lift h-full rounded-3xl p-7 shadow-soft">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-muted text-foreground">
                    <Icon className="size-[18px]" strokeWidth={1.5} />
                  </span>
                  <p className="mt-6 text-[11px] tracking-[0.2em] text-muted-foreground">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed font-light text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- El guía ---------- */
export function Guide() {
  const t = useCopy().guide;
  return (
    <section id="soluciones" className="scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl bg-card p-8 shadow-soft sm:p-12">
            <p className={eyebrowClass}>Sitely</p>
            <blockquote className="mt-10 text-3xl leading-[1.1] font-medium tracking-tighter text-balance text-foreground sm:text-5xl">
              {t.quote}
            </blockquote>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass flex h-full flex-col justify-between rounded-3xl p-8 shadow-soft sm:p-12">
            <p className="text-xl leading-relaxed font-light text-pretty text-muted-foreground sm:text-2xl">
              {t.lead} <span className="text-foreground">{t.leadStrong}</span>
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {t.items.map((c, i) => (
                <li key={c}>
                  <Reveal delay={200 + i * 80}>
                    <span className="flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm text-foreground">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                        <Check className="size-3.5" />
                      </span>
                      {c}
                    </span>
                  </Reveal>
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
export function Process() {
  const t = useCopy().process;
  return (
    <section id="proceso" className="scroll-mt-12 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
          {t.steps.map(([title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="lift h-full rounded-3xl bg-card p-8 shadow-soft">
                  <span className="bg-gradient-primary bg-clip-text text-6xl font-light tracking-tighter text-transparent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 text-2xl font-medium tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed font-light text-muted-foreground">{text}</p>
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
function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
          <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={1.75} />
          {f}
        </li>
      ))}
    </ul>
  );
}

export function Plans() {
  const all = useCopy();
  const t = all.plans;
  return (
    <section id="planes" className="scroll-mt-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="mt-14 grid items-stretch gap-5 md:grid-cols-2">
          {t.items.map((p, i) => {
            const soft = p.featured ? "text-ink-foreground/65" : "text-muted-foreground";
            return (
              <Reveal key={p.name} delay={i * 120} className="h-full">
                <article
                  className={cn(
                    "lift flex h-full flex-col rounded-3xl p-8 shadow-soft",
                    p.featured ? "bg-ink text-ink-foreground shadow-lift" : "glass text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "self-start rounded-full px-3 py-1 text-[10px] tracking-[0.18em] uppercase",
                      p.featured ? "bg-ink-foreground text-ink" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {p.tag}
                  </span>
                  <h3 className="mt-5 text-2xl font-medium tracking-tight">{p.name}</h3>
                  <p className={cn("mt-2 leading-relaxed font-light", soft)}>{p.text}</p>

                  <p className="mt-8 flex items-baseline gap-2">
                    <span className="text-5xl leading-none font-medium tracking-tighter sm:text-6xl">
                      {p.price}
                    </span>
                    <span className={cn("text-xs tracking-[0.16em]", soft)}>{t.currency}</span>
                  </p>
                  <p className={cn("mt-3 text-sm", soft)}>
                    +{" "}
                    <span
                      className={cn(
                        "font-medium",
                        p.featured ? "text-ink-foreground" : "text-foreground",
                      )}
                    >
                      {t.maintenancePrice}
                    </span>{" "}
                    {t.maintenanceSuffix}
                  </p>

                  <div className="mt-8">
                    <CheckList items={p.features} />
                  </div>

                  <div
                    className={cn(
                      "mt-8 flex-1 border-t pt-6",
                      p.featured ? "border-ink-foreground/15" : "border-border",
                    )}
                  >
                    <p className={cn("mb-4 text-[10px] tracking-[0.2em] uppercase", soft)}>
                      {t.maintenanceTitle}
                    </p>
                    <CheckList items={t.maintenanceItems} />
                  </div>

                  <a
                    href={whatsappUrl(all.whatsapp.plan(p.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "mt-10 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-0.5",
                      p.featured
                        ? "bg-ink-foreground text-ink hover:bg-ink-foreground/90"
                        : "bg-primary text-primary-foreground hover:bg-primary-glow",
                    )}
                  >
                    {t.cta}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Preguntas ---------- */
export function Faq() {
  const t = useCopy().faq;
  return (
    <section id="faq" className="scroll-mt-12 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {t.items.map(([q, a], i) => (
            <Reveal key={q} delay={i * 80}>
              <AccordionItem
                value={q ?? String(i)}
                className="glass rounded-2xl border-b-0 px-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <AccordionTrigger className="py-5 text-base font-normal text-foreground hover:no-underline sm:text-lg">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed font-light text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
