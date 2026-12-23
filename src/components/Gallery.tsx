import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";

type Props = { label: string; shots: { file: string; title: string }[]; sizes: string; thumbs?: boolean };

const src = (file: string, w: number) => `/projects/${file}-${w}.webp`;

export function Gallery({ label, shots, sizes, thumbs }: Props) {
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
        <div className={thumbs ? "mt-6 grid grid-cols-2 gap-2 min-[380px]:grid-cols-4 md:gap-3" : "mt-6 flex flex-wrap gap-x-1 gap-y-1"}>
          {shots.map((s, i) => (
            <button
              key={s.file}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`group min-h-11 cursor-pointer rounded-lg text-[0.9375rem] text-mute transition-colors hover:text-paper aria-pressed:text-paper ${thumbs ? "" : "px-3 aria-pressed:bg-slab"}`}
            >
              {thumbs && (
                <img
                  src={src(s.file, 800)}
                  alt=""
                  width={800}
                  height={500}
                  loading="lazy"
                  className="mb-1.5 aspect-[16/10] w-full rounded-lg border border-line object-cover opacity-70 transition group-hover:opacity-100 group-aria-pressed:border-filament group-aria-pressed:opacity-100"
                />
              )}
              {s.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
