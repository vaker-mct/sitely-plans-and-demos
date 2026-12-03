import { ArrowRight, Check, Zap } from "lucide-react";
import { whatsappUrl } from "./contact";
import { useCopy } from "./i18n";
import { Reveal } from "./reveal";

export function Hero() {
  const t = useCopy();
  return (
    <section id="inicio" className="relative overflow-hidden px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
      {/* soft colour wash behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[36rem] max-w-5xl rounded-full bg-primary-glow/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="text-primary">✦</span> {t.hero.badge}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-7 text-4xl leading-[1.05] font-medium tracking-tighter text-balance text-foreground sm:text-7xl lg:text-8xl">
            {t.hero.title}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed font-light text-pretty text-muted-foreground sm:text-xl">
            {t.hero.lead}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl(t.whatsapp.demo)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift sm:w-auto"
            >
              {t.hero.cta}
            </a>
            <a
              href="#proceso"
              className="group glass inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-medium text-foreground transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift sm:w-auto"
            >
              {t.hero.how}
              <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={320} className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
        <BrowserMockup url={t.hero.url} chip1={t.hero.chip1} chip2={t.hero.chip2} />
      </Reveal>
    </section>
  );
}

/** Decorative Safari-style window with a stylised site inside. */
function BrowserMockup({
  url,
  chip1,
  chip2,
}: {
  url: string;
  chip1: readonly string[];
  chip2: readonly string[];
}) {
  return (
    <div aria-hidden className="relative">
      <div className="animate-float-slow overflow-hidden rounded-2xl border border-border bg-card shadow-window sm:rounded-3xl">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-border bg-muted/70 px-4 py-3">
          <div className="flex shrink-0 gap-1.5">
            <span className="size-3 rounded-full bg-destructive/70" />
            <span className="size-3 rounded-full bg-chart-5" />
            <span className="size-3 rounded-full bg-success" />
          </div>
          <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center rounded-lg bg-card text-xs text-muted-foreground">
            {url}
          </div>
          <div className="w-12 shrink-0" />
        </div>

        {/* page */}
        <div className="grid gap-6 bg-linear-to-b from-card to-background p-5 sm:grid-cols-[1.1fr_1fr] sm:gap-10 sm:p-10">
          <div className="flex flex-col justify-center">
            <div className="h-2.5 w-24 rounded-full bg-primary/25" />
            <div className="mt-5 h-5 w-11/12 rounded-full bg-foreground/85 sm:h-7" />
            <div className="mt-2.5 h-5 w-8/12 rounded-full bg-foreground/85 sm:h-7" />
            <div className="mt-6 h-2.5 w-full rounded-full bg-muted-foreground/20" />
            <div className="mt-2 h-2.5 w-10/12 rounded-full bg-muted-foreground/20" />
            <div className="mt-2 h-2.5 w-7/12 rounded-full bg-muted-foreground/20" />
            <div className="mt-7 flex gap-3">
              <div className="h-9 w-32 rounded-full bg-gradient-primary" />
              <div className="h-9 w-24 rounded-full border border-border bg-card" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-20 rounded-full bg-muted-foreground/25" />
              <div className="h-6 w-16 rounded-full bg-success/15" />
            </div>
            <div className="mt-5 flex h-28 items-end gap-2 sm:h-40 sm:gap-3">
              {[38, 52, 46, 64, 58, 78, 92].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-lg bg-linear-to-t from-primary to-primary-glow"
                  style={{ height: `${h}%`, opacity: 0.35 + i * 0.1 }}
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-10 rounded-xl bg-muted" />
              <div className="h-10 rounded-xl bg-muted" />
              <div className="h-10 rounded-xl bg-muted" />
            </div>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="glass animate-float absolute -top-5 right-3 hidden items-center gap-2.5 rounded-2xl px-4 py-3 shadow-lift sm:flex lg:-right-8">
        <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Zap className="size-4" />
        </span>
        <span className="text-left">
          <span className="block text-xs text-muted-foreground">{chip1[0]}</span>
          <span className="block text-sm font-medium text-foreground">{chip1[1]}</span>
        </span>
      </div>
      <div
        className="glass animate-float absolute -bottom-6 left-3 hidden items-center gap-2.5 rounded-2xl px-4 py-3 shadow-lift sm:flex lg:-left-8"
        style={{ animationDelay: "-3.5s" }}
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-success/15 text-success">
          <Check className="size-4" />
        </span>
        <span className="text-left">
          <span className="block text-xs text-muted-foreground">{chip2[0]}</span>
          <span className="block text-sm font-medium text-foreground">{chip2[1]}</span>
        </span>
      </div>
    </div>
  );
}
