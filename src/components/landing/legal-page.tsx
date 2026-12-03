import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { LangProvider, copy, pathFor } from "./i18n";
import { legal, type LegalDoc } from "./legal-content";
import { Navbar } from "./navbar";
import type { Lang } from "./pricing";
import { Reveal } from "./reveal";
import { SiteFooter } from "./site-footer";

export function LegalPage({ lang, doc }: { lang: Lang; doc: LegalDoc }) {
  const d = legal[lang][doc];
  return (
    <LangProvider lang={lang}>
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar page={doc} />
        <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-20 pb-24 sm:pt-28">
          <Reveal>
            <p className="text-[11px] tracking-[0.24em] text-muted-foreground uppercase">
              {d.updated}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-4 text-5xl leading-[1.05] font-medium tracking-tighter text-foreground sm:text-7xl">
              {d.title}
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 text-xl leading-relaxed font-light text-muted-foreground">
              {d.intro}
            </p>
          </Reveal>

          <div className="mt-14 divide-y divide-border border-y border-border">
            {d.sections.map(([heading, text], i) => (
              <Reveal key={heading} delay={i * 60}>
                <section className="grid gap-2 py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
                  <h2 className="text-sm font-medium text-foreground">{heading}</h2>
                  <p className="leading-relaxed font-light text-muted-foreground">{text}</p>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <Link
              to={pathFor(lang, "home")}
              className="group mt-12 inline-flex items-center gap-2 text-sm text-foreground"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 ease-out group-hover:-translate-x-1" />
              {copy[lang].footer.back}
            </Link>
          </Reveal>
        </main>
        <footer className="mx-auto w-full max-w-6xl border-t border-border px-5 py-8">
          <SiteFooter />
        </footer>
      </div>
    </LangProvider>
  );
}

export function legalHead(lang: Lang, doc: LegalDoc) {
  const d = legal[lang][doc];
  const title = `${d.title} — Sitely`;
  return {
    meta: [
      { title },
      { name: "description", content: d.intro },
      { property: "og:title", content: title },
      { property: "og:description", content: d.intro },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
