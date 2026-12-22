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
      <div className="shell pb-20 md:pb-28">
        <h3 className="wide text-2xl">{t.skills.title}</h3>
        <dl className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.items.map((skill) => (
            <div key={skill.name}>
              <dt className="text-lg font-semibold text-paper">{skill.name}</dt>
              <dd className="mt-1.5 max-w-[28rem] text-pretty">{skill.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
