import { m, useReducedMotion } from "framer-motion";
import { site } from "../config";
import { useI18n } from "../i18n";
import { ButtonLink } from "./ui";

const PRINT = { duration: 2.6, ease: [0.45, 0, 0.35, 1] as const, delay: 0.25 };

/** The photo appears from the bottom up, like a piece on a print bed. */
function PrintedPhoto({ alt }: { alt: string }) {
  const reduced = useReducedMotion();
  return (
    <div className="plate relative aspect-square overflow-visible">
      <div className="infill absolute inset-0 overflow-hidden rounded-[9px]">
        <m.img
          src="/sasha.webp"
          alt={alt}
          width={920}
          height={920}
          fetchPriority="high"
          className="size-full object-cover"
          initial={reduced ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={PRINT}
        />
      </div>
      {!reduced && (
        <m.div
          aria-hidden
          className="absolute inset-x-[-14px] h-0.5 bg-filament"
          initial={{ top: "100%", opacity: 1 }}
          animate={{ top: "0%", opacity: 0 }}
          transition={{ top: PRINT, opacity: { delay: PRINT.delay + PRINT.duration - 0.1, duration: 0.4 } }}
        />
      )}
    </div>
  );
}

export function Hero() {
  const { t, lang } = useI18n();
  const cv = site.cv[lang];
  return (
    <section id="top" className="shell grid items-center gap-x-16 gap-y-12 pt-10 pb-24 md:grid-cols-[1.25fr_1fr] md:pt-20 md:pb-32 lg:gap-x-24">
      <div>
        <h1>
          <span className="wide block text-[clamp(3.25rem,8.4vw,6.75rem)] leading-[0.95]!">Sasha Otero</span>
          <span className="mt-5 block text-xl font-medium text-paper md:text-2xl">{t.hero.role}</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg text-pretty">{t.hero.pitch}</p>
        <p className="mt-3 max-w-[34rem] text-lg text-pretty text-mute">{t.hero.goal}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#projects" variant="primary">
            {t.hero.cta}
          </ButtonLink>
          {cv && (
            <ButtonLink href={cv} download>
              {t.cv}
            </ButtonLink>
          )}
          {site.email && <ButtonLink href={`mailto:${site.email}`}>{t.hero.email}</ButtonLink>}
          <ButtonLink href={site.linkedin} external>
            LinkedIn
          </ButtonLink>
          <ButtonLink href={site.github} external>
            GitHub
          </ButtonLink>
        </div>
      </div>
      <div className="w-full max-w-sm md:max-w-none">
        <PrintedPhoto alt={t.hero.photoAlt} />
      </div>
    </section>
  );
}
