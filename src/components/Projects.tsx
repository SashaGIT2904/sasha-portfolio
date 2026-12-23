import type { ReactNode } from "react";
import { useI18n } from "../i18n";
import { ApiConsole } from "./ApiConsole";
import { Gallery } from "./Gallery";
import { Stack } from "./ui";

const files = {
  archer: ["archer1-observaciones", "archer1-resumen", "archer1-registro", "archer1-tecnico"],
  meetfit: ["meetfit-registro", "meetfit-login"],
  blog: ["databank-inicio", "databank-detalle"],
  contacts: ["contactos-lista"],
};

const WIDE = "(min-width: 1024px) 700px, 92vw";
const HALF = "(min-width: 768px) 560px, 92vw";

type InfoProps = {
  name: string;
  kind: string;
  text: string;
  noteTitle: string;
  note: string;
  tests?: string;
  stack: string[];
  repo: string;
};

function Info({ name, kind, text, noteTitle, note, tests, stack, repo }: InfoProps) {
  const { t } = useI18n();
  return (
    <div>
      <h3 className="wide text-2xl md:text-3xl">{name}</h3>
      <p className="mt-2 text-mute">{tests ? `${kind}, ${tests}` : kind}</p>
      <p className="mt-5 max-w-[36rem] text-pretty">{text}</p>
      <p className="mt-4 max-w-[36rem] text-pretty">
        <strong className="font-semibold text-paper">{noteTitle}.</strong> {note}
      </p>
      <div className="mt-5">
        <Stack items={stack} />
      </div>
      <a
        href={`https://github.com/${repo}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t.projects.code}: ${name}`}
        className="mt-3 inline-flex min-h-11 items-center font-semibold text-filament underline decoration-1 underline-offset-[6px] transition-colors hover:text-paper"
      >
        {t.projects.code}
      </a>
    </div>
  );
}

function Row({ media, children }: { media: ReactNode; children: ReactNode }) {
  return (
    <article className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.55fr_1fr]">
      <div className="min-w-0 max-lg:order-last">{media}</div>
      {children}
    </article>
  );
}

export function Projects() {
  const { t } = useI18n();
  const p = t.projects;
  const shots = (key: keyof typeof files) =>
    files[key].map((file, i) => ({ file, title: p[key].shots[i] ?? file }));

  return (
    <section id="projects" className="border-t border-line">
      <div className="shell py-20 md:py-28">
        <h2 className="wide text-4xl md:text-6xl">{p.title}</h2>
        <p className="mt-5 max-w-[36rem] text-lg text-pretty text-mute">{p.intro}</p>

        <div className="mt-14 space-y-24 md:mt-20 md:space-y-32">
          <Row media={<Gallery label={`${p.shots} Archer1`} shots={shots("archer")} sizes={WIDE} />}>
            <Info
              {...p.archer}
              noteTitle={p.mine}
              note={p.archer.mine}
              stack={["React", "TypeScript", "Express", "Prisma"]}
              repo="IgrowkerTraining/i006-archer1-fullstack"
            />
          </Row>

          <Row media={<Gallery label={`${p.shots} MeetFit`} shots={shots("meetfit")} sizes={WIDE} />}>
            <Info
              {...p.meetfit}
              noteTitle={p.mine}
              note={p.meetfit.mine}
              stack={["React", "Flask", "SQLAlchemy"]}
              repo="4GeeksAcademy/MeetFit_SO"
            />
          </Row>

          <Row media={<ApiConsole />}>
            <Info
              {...p.flask}
              noteTitle={p.decision}
              note={p.flask.decision}
              stack={["Python", "Flask", "SQLAlchemy", "JWT", "Pytest"]}
              repo="SashaGIT2904/FlaskStarWars"
            />
          </Row>

          <div className="grid gap-x-14 gap-y-24 md:grid-cols-2">
            {(["blog", "contacts"] as const).map((key) => (
              <article key={key} className="flex min-w-0 flex-col gap-8">
                <Info
                  {...p[key]}
                  noteTitle={p.decision}
                  note={p[key].decision}
                  stack={["React", "React Router", "Vite", "Vitest"]}
                  repo={key === "blog" ? "SashaGIT2904/BlogStarWars" : "SashaGIT2904/ContactList_API"}
                />
                <Gallery label={`${p.shots} ${p[key].name}`} shots={shots(key)} sizes={HALF} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
