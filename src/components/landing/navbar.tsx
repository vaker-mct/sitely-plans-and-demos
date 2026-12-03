import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { whatsappUrl } from "./contact";
import { otherLang, pathFor, useCopy, useLang, type PageKey } from "./i18n";
import { ThemeToggle } from "./theme-toggle";
import logo from "@/assets/sitely-logo.png.asset.json";

const anchors = ["#soluciones", "#proceso", "#planes", "#resultados"];

/** `page` is the page being shown, so the language switch lands on its translation. */
export function Navbar({ page }: { page: PageKey }) {
  const lang = useLang();
  const t = useCopy();
  const [open, setOpen] = useState(false);
  const onHome = page === "home";
  const links = onHome
    ? t.nav.links.map((label, i) => ({ label, href: anchors[i] ?? "#inicio" }))
    : [];

  const logoImg = (
    <img
      src={logo.url}
      alt="Sitely"
      width={404}
      height={160}
      className="h-7 w-auto dark:invert"
      fetchPriority="high"
    />
  );

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass animate-fade-in mx-auto max-w-6xl rounded-3xl shadow-soft">
        <div className="grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-5 md:grid-cols-[1fr_auto_1fr]">
          {onHome ? (
            <a href="#inicio" className="flex min-w-0 items-center" aria-label={t.nav.home}>
              {logoImg}
            </a>
          ) : (
            <Link
              to={pathFor(lang, "home")}
              className="flex min-w-0 items-center"
              aria-label={t.nav.home}
            >
              {logoImg}
            </Link>
          )}

          <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:bg-accent hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-1">
            <Link
              to={pathFor(otherLang(lang), page)}
              aria-label={t.nav.switchLang}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-full px-3 text-xs tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:bg-accent hover:text-foreground"
            >
              {t.nav.switchLangShort}
            </Link>
            <ThemeToggle />
            <a
              href={whatsappUrl(t.whatsapp.demo)}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 hidden shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-primary-glow hover:shadow-lift sm:inline-flex"
            >
              {t.nav.cta}
            </a>
            {onHome ? (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent md:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            ) : null}
          </div>
        </div>

        <div
          className={`grid transition-all duration-300 ease-out md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav aria-label="Menú" className="flex flex-col gap-1 px-3 pb-4" hidden={!open}>
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-base text-foreground transition-colors hover:bg-accent"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={whatsappUrl(t.whatsapp.demo)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-primary px-4 py-3 text-center text-base font-medium text-primary-foreground"
              >
                {t.nav.cta}
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
