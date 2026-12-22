import { useI18n } from "../i18n";

export function Experience() {
  const { t } = useI18n();
  const [main, ...rest] = t.experience.items;
  if (!main) return null;
  return (
    <section id="experience" className="border-t border-line">
      <div className="shell py-20 md:py-28">
        <h2 className="wide text-3xl md:text-[2.5rem]">{t.experience.title}</h2>
        <article className="plate mt-10 grid gap-x-16 gap-y-5 p-6 md:grid-cols-2 md:p-10">
          <div>
            <h3 className="wide text-2xl md:text-3xl">{main.org}</h3>
            <p className="mt-3 font-medium text-paper">{main.role}</p>
            <p className="text-mute">{main.when}</p>
          </div>
          <p className="max-w-[38rem] text-pretty">{main.text}</p>
        </article>
        <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {rest.map((item) => (
            <article key={item.org}>
              <h3 className="text-xl font-semibold text-paper">{item.org}</h3>
              <p className="mt-1 text-paper">{item.role}</p>
              <p className="text-mute">{item.when}</p>
              <p className="mt-3 max-w-[34rem] text-pretty">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-10 border-t border-line pt-12 md:grid-cols-2">
          <div>
            <h3 className="wide text-2xl">{t.experience.educationTitle}</h3>
            <ul className="mt-5 space-y-5">
              {t.experience.education.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-pretty text-paper">{item.title}</p>
                  <p className="text-mute">
                    {item.place}, {item.when}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="wide text-2xl">{t.experience.languagesTitle}</h3>
            <dl className="mt-5 grid max-w-sm grid-cols-2 gap-x-8 gap-y-5">
              {t.experience.languages.map((item) => (
                <div key={item.name}>
                  <dt className="font-semibold text-paper">{item.name}</dt>
                  <dd className="text-mute">{item.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
