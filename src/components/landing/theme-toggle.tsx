import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useCopy } from "./i18n";

/** Light by default; the visitor's choice is remembered on their device. */
export function ThemeToggle() {
  const t = useCopy().nav;
  const [dark, setDark] = useState(false);

  // The saved theme is applied by the inline script in __root.tsx; mirror it here after hydration.
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // storage unavailable (private mode): the choice lasts for this visit only
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? t.toLight : t.toDark}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent"
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}
