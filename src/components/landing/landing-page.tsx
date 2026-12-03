import { FooterCta } from "./footer-cta";
import { Hero } from "./hero";
import { LangProvider } from "./i18n";
import { Navbar } from "./navbar";
import type { Lang } from "./pricing";
import { Faq, Guide, Plans, Problem, Process, TrustBand } from "./sections";

export function LandingPage({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <div className="min-h-screen bg-background">
        <Navbar page="home" />
        <main>
          <Hero />
          <TrustBand />
          <Problem />
          <Guide />
          <Process />
          <Plans />
          <Faq />
        </main>
        <FooterCta />
      </div>
    </LangProvider>
  );
}

const meta = {
  es: {
    title: "Sitely — Webs que venden",
    description: "Diseño web y copywriting directo. Pedí tu demo gratis y mirá tu sitio en 24hs.",
  },
  en: {
    title: "Sitely — Websites that sell",
    description:
      "Web design and direct copywriting. Get a free demo and see your site in 24 hours.",
  },
};

export function landingHead(lang: Lang) {
  const { title, description } = meta[lang];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
