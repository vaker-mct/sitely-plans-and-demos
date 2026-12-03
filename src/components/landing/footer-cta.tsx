import { ArrowRight } from "lucide-react";
import logo from "@/assets/sitely-logo.png.asset.json";
import { whatsappUrl } from "./contact";
import { Reveal } from "./reveal";

export function FooterCta() {
  return (
    <footer id="contacto" className="scroll-mt-24 px-3 pb-3 sm:px-6 sm:pb-6">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-foreground px-6 pt-20 pb-10 text-background sm:px-14 sm:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary-glow/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl">
              ¿Listo para transformar la presencia de tu empresa?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-background/70">
              Pedí tu demo gratis y recibí en 24hs una maqueta previa de tu sitio, sin compromiso.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-background px-8 py-4 text-base font-semibold text-foreground transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift"
            >
              Solicitar Demo de 24hs (Gratis)
              <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </a>
          </div>

          <div className="relative mt-20 flex flex-col items-center gap-6 border-t border-background/15 pt-8 md:flex-row md:justify-between">
            <img
              src={logo.url}
              alt="Sitely"
              width={404}
              height={160}
              loading="lazy"
              className="h-8 w-auto invert"
            />
            <nav
              aria-label="Legales y redes"
              className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-background/70"
            >
              {["Términos", "Privacidad", "Instagram", "LinkedIn"].map((l) => (
                <a
                  key={l}
                  href="#contacto"
                  className="transition-colors duration-300 hover:text-background"
                >
                  {l}
                </a>
              ))}
            </nav>
            <p className="text-sm text-background/50">© 2026 Sitely</p>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
