import { createFileRoute } from "@tanstack/react-router";
import { FooterCta } from "@/components/landing/footer-cta";
import { Hero } from "@/components/landing/hero";
import { Navbar } from "@/components/landing/navbar";
import { Faq, Guide, Plans, Problem, Process, TrustBand } from "@/components/landing/sections";

const title = "Sitely — Diseño web y copywriting de alta conversión";
const description =
  "Diseñamos la presencia digital que tu negocio necesita para vender más. Pedí tu demo gratis en 24hs, sin compromiso.";

// No og:image here: hosting injects the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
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
  );
}
