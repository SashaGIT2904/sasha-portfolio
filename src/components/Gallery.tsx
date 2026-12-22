import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";

type Props = { label: string; shots: { file: string; title: string }[]; sizes: string };

const src = (file: string, w: number) => `/projects/${file}-${w}.webp`;

export function Gallery({ label, shots, sizes }: Props) {
  const [index, setIndex] = useState(0);
  const shot = shots[index];
  if (!shot) return null;
  return (
    <div role="group" aria-label={label}>
      <div className="plate relative aspect-[16/10] overflow-visible">
        <AnimatePresence initial={false}>
          <m.img
            key={shot.file}
            src={src(shot.file, 1600)}
            srcSet={`${src(shot.file, 800)} 800w, ${src(shot.file, 1600)} 1600w`}
            sizes={sizes}
            alt={`${label}: ${shot.title}`}
            width={1600}
            height={1000}
            loading="lazy"
            className="absolute inset-0 size-full rounded-[9px] object-cover object-top"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 1 }}
          />
        </AnimatePresence>
      </div>
      {shots.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-x-1 gap-y-1">
          {shots.map((s, i) => (
            <button
              key={s.file}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="min-h-11 cursor-pointer rounded-lg px-3 text-[0.9375rem] text-mute transition-colors hover:text-paper aria-pressed:bg-slab aria-pressed:text-paper"
            >
              {s.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
