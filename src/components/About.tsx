import { useI18n } from "../i18n";

export function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="border-t border-line">
      <div className="shell grid gap-x-16 gap-y-8 py-20 md:grid-cols-2 md:py-28">
        <h2 className="wide text-3xl md:text-[2.5rem]">{t.about.title}</h2>
        <div className="max-w-[38rem] space-y-5 text-pretty">
          {t.about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
