import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en } from "./content/en";
import { es, type Content } from "./content/es";

export type Lang = "es" | "en";
const contents: Record<Lang, Content> = { es, en };
const KEY = "lang";

const isLang = (v: unknown): v is Lang => v === "es" || v === "en";

// ?lang=en wins, so a link can be shared in a given language.
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(KEY);
    if (isLang(saved)) return saved;
  } catch {
    // Storage can be blocked; the browser language is enough.
  }
  return /^(es|ca|gl|eu)\b/i.test(navigator.language) ? "es" : "en";
}

const Ctx = createContext<{ lang: Lang; t: Content; setLang: (l: Lang) => void } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = contents[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    // Set here and not in index.html: a fixed canonical would tell search engines to ignore ?lang=en.
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    const hasLang = new URLSearchParams(location.search).has("lang");
    canonical.href = `https://sashaotero.vercel.app/${hasLang ? `?lang=${lang}` : ""}`;
  }, [lang, t]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Not saved; the choice still applies to this visit.
    }
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    }
  };

  return <Ctx.Provider value={{ lang, t, setLang }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useI18n must be used inside LanguageProvider");
  return value;
}
