import { useEffect, useState } from "react";
import { useI18n, type Lang } from "../i18n";

const sections = ["projects", "experience", "about", "tools", "contact"] as const;

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-lg border border-line p-0.5">
      {(["es", "en"] as Lang[]).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={code === "es" ? "ES, español" : "EN, English"}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className="h-11 min-w-10 cursor-pointer rounded-md px-2 text-sm font-semibold text-mute transition-colors hover:text-paper aria-pressed:bg-line aria-pressed:text-paper"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a href="#top" className="wide flex h-11 shrink-0 items-center text-lg">
          Sasha Otero
        </a>
        <nav aria-label={t.nav.label} className="hidden gap-7 text-[0.9375rem] lg:flex">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className="py-2.5 whitespace-nowrap text-mute transition-colors hover:text-paper">
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            className="h-11 min-w-11 cursor-pointer rounded-lg px-3 text-[0.9375rem] max-[359px]:px-0 font-semibold text-paper lg:hidden"
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label={t.nav.label} className="shell border-t border-line py-3 lg:hidden">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-lg text-paper">
              {t.nav[id]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
