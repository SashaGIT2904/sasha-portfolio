import { useState } from "react";
import { useI18n } from "../i18n";

// Captured from FlaskStarWars running locally with its own seed data.
const calls = [
  {
    request: "GET /planets?per_page=2",
    status: "200 OK",
    ok: true,
    body: `{
  "page": 1,
  "pages": 2,
  "results": [
    {
      "diameter": 10465,
      "id": 1,
      "name": "Tatooine",
      "population": 200000
    },
    {
      "diameter": 12500,
      "id": 2,
      "name": "Alderaan",
      "population": 2000000000
    }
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
  return (
    <figure>
      <div className="plate">
        <div role="group" aria-label={t.projects.flask.requests} className="flex flex-wrap gap-1 border-b border-line p-2">
          {t.projects.flask.steps.map((step, i) => (
            <button
              key={step}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="min-h-11 cursor-pointer rounded-md px-3 text-[0.9375rem] text-mute transition-colors hover:text-paper aria-pressed:bg-line aria-pressed:text-paper"
            >
              {step}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="min-h-[31rem] p-5 font-mono text-[0.8125rem] leading-relaxed md:p-7 md:text-sm">
          <p className="break-all text-paper">{call.request}</p>
          <p className={call.ok ? "text-soft" : "text-filament"}>{call.status}</p>
          <pre className="mt-5 overflow-x-auto text-soft">{call.body}</pre>
        </div>
      </div>
      <figcaption className="mt-6 text-[0.9375rem] text-mute">{t.projects.flask.caption}</figcaption>
    </figure>
  );
}
