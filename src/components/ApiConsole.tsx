import { useState } from "react";
import { useI18n } from "../i18n";

// Captured from FlaskStarWars running locally with its own seed data. Only the spacing has been compacted.
const calls = [
  {
    request: "GET /planets?per_page=2",
    status: "200 OK",
    ok: true,
    body: `{
  "page": 1,
  "pages": 2,
  "results": [
    {"diameter": 10465, "id": 1, "name": "Tatooine", "population": 200000},
    {"diameter": 12500, "id": 2, "name": "Alderaan", "population": 2000000000}
  ],
  "total": 3
}`,
  },
  {
    request: "POST /me/favorites/planets/1",
    status: "201 Created",
    ok: true,
    body: `{
  "diameter": 10465,
  "id": 1,
  "name": "Tatooine",
  "population": 200000
}`,
  },
  {
    request: "POST /me/favorites/planets/1",
    status: "409 Conflict",
    ok: false,
    body: `{
  "message": "Already in favourites"
}`,
  },
  {
    request: "GET /me/favorites",
    status: "401 Unauthorized",
    ok: false,
    body: `{
  "msg": "Missing Authorization Header"
}`,
  },
];

export function ApiConsole() {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const call = calls[index]!;
  const steps = t.projects.flask.steps;
  const step = steps[index]!;
  return (
    <figure>
      <div className="plate">
        <div role="group" aria-label={t.projects.flask.requests} className="flex flex-wrap gap-1 border-b border-line p-2">
          {steps.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="min-h-11 cursor-pointer rounded-md px-3 text-[0.9375rem] text-mute transition-colors hover:text-paper aria-pressed:bg-line aria-pressed:text-paper"
            >
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="min-h-40 p-5 md:min-h-0 md:px-7 md:py-6 lg:max-xl:min-h-36">
          <p className="text-xl font-semibold text-paper">{step.result}</p>
          <p className="mt-1.5 text-pretty">{step.text}</p>
        </div>
        {/* Every response shares one grid cell, so the box keeps the height of the longest one */}
        <div className="grid border-t border-line p-5 font-mono text-[0.78125rem] leading-relaxed md:px-7 md:py-6">
          {calls.map((c) => (
            <div key={c.status} className={`min-w-0 [grid-area:1/1] ${c === call ? "" : "invisible"}`}>
              <p className="flex flex-wrap justify-between gap-x-6">
                <span className="break-all text-paper">{c.request}</span>
                <span className={c.ok ? "text-soft" : "text-filament"}>{c.status}</span>
              </p>
              <pre className="mt-4 whitespace-pre-wrap text-soft">{c.body}</pre>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-6 text-[0.9375rem] text-mute">{t.projects.flask.caption}</figcaption>
    </figure>
  );
}
