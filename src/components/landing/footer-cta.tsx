import { ArrowRight } from "lucide-react";
import { whatsappUrl } from "./contact";
import { useCopy } from "./i18n";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";

export function FooterCta() {
  const t = useCopy();
  return (
    <footer id="contacto" className="scroll-mt-24 px-3 pb-3 sm:px-6 sm:pb-6">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink px-6 pt-20 pb-8 text-ink-foreground sm:px-14 sm:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary-glow/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal delay={120}>
              <h2 className="text-5xl leading-[1.05] font-medium tracking-tighter text-balance sm:text-7xl">
                {t.footer.title}
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed font-light text-ink-foreground/70">
                {t.footer.lead}
              </p>
            </Reveal>
            <Reveal delay={320}>
              <a
                href={whatsappUrl(t.whatsapp.demo)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-ink-foreground px-8 py-4 text-base font-medium text-ink transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift"
              >
                {t.footer.cta}
                <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
              </a>
            </Reveal>
          </div>

          <div className="relative mt-20 border-t border-ink-foreground/15 pt-7">
            <SiteFooter onInk />
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
