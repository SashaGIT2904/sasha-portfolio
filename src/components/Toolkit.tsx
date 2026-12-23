import { m } from "framer-motion";
import { useState } from "react";
import { useI18n } from "../i18n";

// Same drawing as the header of github.com/SashaGIT2904, normalised to one plate at y = 83.
const plates: { lines: string[]; accent?: string }[] = [
  {
    lines: [
      "650,20 759.1,83 743.5,92 634.4,29 650,20",
      "625.8,34 655.2,51 570.3,100 540.9,83 625.8,34",
      "662.1,59 731.4,99",
      "650,66 703.7,97",
      "627.5,79 641.3,87",
      "613.6,87 627.5,95",
      "591.1,100 660.4,140",
    ],
    accent: "656.9,88 703.7,115 674.2,132 627.5,105 656.9,88",
  },
  {
    lines: [
      "551.3,83 570.5,71.9 665.6,110",
      "549.5,78 559.9,84 551.3,89 540.9,83 549.5,78",
      "577.3,98 599.6,85.1 665.6,110",
      "575.5,93 585.9,99 577.3,104 566.9,98 575.5,93",
      "603.2,113 628.7,98.3 665.6,110",
      "601.5,108 611.9,114 603.2,119 592.8,113 601.5,108",
      "748.7,83 729.7,84 665.6,110",
      "749.6,77.5 759.1,83 748.7,89 739.2,83.5 749.6,77.5",
      "724.5,97 705.4,98 665.6,110",
      "725.3,91.5 734.9,97 724.5,103 715,97.5 725.3,91.5",
    ],
  },
  {
    lines: [
      "650,20 759.1,83",
      "634.4,29 743.5,92",
      "618.8,38 727.9,101",
      "603.2,47 712.4,110",
      "587.6,56 696.8,119",
      "572.1,65 681.2,128",
      "556.5,74 665.6,137",
      "540.9,83 650,146",
      "650,20 540.9,83",
      "686.4,41 577.3,104",
      "722.7,62 613.6,125",
      "759.1,83 650,146",
    ],
  },
];

const GAP = 92;
const TESTS = 3;

function Plate({ index, active }: { index: number; active: number | null }) {
  const plate = plates[index]!;
  const isActive = active === index;
  const dim = active !== null && active !== TESTS && !isActive;
  // The plates above the active one lift and those below sink, to leave it in view.
  const spread = active === null || active === TESTS ? 0 : index < active ? -26 : index > active ? 26 : 0;
  const edge = isActive ? "var(--color-filament)" : "var(--color-soft)";
  return (
    <m.g initial={false} animate={{ y: index * GAP + spread, opacity: dim ? 0.35 : 1 }}>
      <polygon points="520.1,83 650,158 779.9,83 779.9,92 650,167 520.1,92" fill="var(--color-ink)" stroke={edge} strokeWidth="1.6" strokeLinejoin="round" />
      <g fill="none" stroke="var(--color-wire)">
        <polyline points="520.1,86 650,161 779.9,86" />
        <polyline points="520.1,89 650,164 779.9,89" />
      </g>
      <polygon points="650,8 779.9,83 650,158 520.1,83" fill="var(--color-slab)" stroke={edge} strokeWidth="1.6" strokeLinejoin="round" />
      <g fill="none" stroke="var(--color-wire)" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        {plate.lines.map((points) => (
          <polyline key={points} points={points} />
        ))}
        {plate.accent && <polyline points={plate.accent} stroke="var(--color-filament)" strokeWidth="2" />}
      </g>
      {index > 0 && (
        <line x1="665.6" y1={active === TESTS ? 30 : 72} x2="665.6" y2="110" stroke="var(--color-filament)" strokeWidth={active === TESTS ? 3 : 2} strokeDasharray="2 5" strokeLinecap="round" />
      )}
      <ellipse cx="665.6" cy="110" rx="6.5" ry="3.8" fill="var(--color-filament)" />
    </m.g>
  );
}

export function Toolkit() {
  const { t } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="tools" className="border-t border-line">
      <div className="shell grid items-center gap-x-16 gap-y-12 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h2 className="wide text-3xl md:text-[2.5rem]">{t.tools.title}</h2>
          <ul className="mt-8" onMouseLeave={() => setActive(null)}>
            {t.tools.layers.map((layer, i) => (
              <li
                key={layer.name}
                onMouseEnter={() => setActive(i)}
                className="grid gap-x-6 border-b border-line py-5 last:border-0 sm:grid-cols-[7rem_1fr]"
              >
                <h3 className={`text-lg font-semibold transition-colors ${active === i ? "text-filament" : "text-paper"}`}>
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    className="-my-2 min-h-11 min-w-11 cursor-pointer py-2 text-left"
                  >
                    {layer.name}
                  </button>
                </h3>
                <div>
                  <p className="text-lg text-pretty">{layer.items.join(", ")}</p>
                  <p className="mt-1 text-pretty text-mute">{layer.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <svg viewBox="505 -28 290 426" role="img" aria-label={t.tools.drawing} className="mx-auto w-full max-w-md">
          {[2, 1, 0].map((i) => (
            <Plate key={i} index={i} active={active} />
          ))}
        </svg>
      </div>
    </section>
  );
}
