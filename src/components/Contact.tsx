import { site } from "../config";
import { useI18n } from "../i18n";
import { ButtonLink } from "./ui";

export function Contact() {
  const { t, lang } = useI18n();
  const cv = site.cv[lang];
  return (
    <>
      <section id="contact" className="border-t border-line">
        <div className="shell py-24 md:py-36">
          <h2 className="wide text-[clamp(2.75rem,8vw,6rem)]">{t.contact.title}</h2>
          <p className="mt-6 max-w-[36rem] text-lg text-pretty">{t.contact.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            {site.email && (
              <ButtonLink href={`mailto:${site.email}`} variant="primary">
                {site.email}
              </ButtonLink>
            )}
            <ButtonLink href={site.linkedin} external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={site.github} external>
              GitHub
            </ButtonLink>
            {cv && (
              <ButtonLink href={cv} download>
                {t.cv}
              </ButtonLink>
            )}
          </div>
        </div>
      </section>
      <footer className="border-t border-line">
        <div className="shell flex flex-col justify-between gap-x-12 gap-y-2 py-8 text-sm text-mute md:flex-row">
          <p>{t.footer}</p>
          <p>{t.star}</p>
        </div>
      </footer>
    </>
  );
}
