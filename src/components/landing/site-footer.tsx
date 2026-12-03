import { Link } from "@tanstack/react-router";
import { pathFor, useCopy, useLang } from "./i18n";
import logo from "@/assets/sitely-logo.png.asset.json";

/** Logo, the two legal links and the year: nothing else. `onInk` = sits on the dark closing block. */
export function SiteFooter({ onInk = false }: { onInk?: boolean }) {
  const lang = useLang();
  const t = useCopy().footer;
  const link = onInk
    ? "text-ink-foreground/65 hover:text-ink-foreground"
    : "text-muted-foreground hover:text-foreground";

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
      <img
        src={logo.url}
        alt="Sitely"
        width={404}
        height={160}
        loading="lazy"
        className={onInk ? "h-6 w-auto invert" : "h-6 w-auto dark:invert"}
      />
      <nav
        aria-label="Legal"
        className="flex items-center gap-6 text-xs tracking-[0.14em] uppercase"
      >
        <Link to={pathFor(lang, "terms")} className={`transition-colors duration-300 ${link}`}>
          {t.terms}
        </Link>
        <Link to={pathFor(lang, "privacy")} className={`transition-colors duration-300 ${link}`}>
          {t.privacy}
        </Link>
        <span className={onInk ? "text-ink-foreground/45" : "text-muted-foreground/70"}>
          © 2026
        </span>
      </nav>
    </div>
  );
}
