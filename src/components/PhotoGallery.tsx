import { useEffect, useRef, useState } from "react";
import { site } from "../config";
import { useI18n } from "../i18n";

const photos = site.makerPhotos;

export function PhotoGallery() {
  const { t, lang } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const photo = isOpen ? photos[index] : undefined;

  const move = (step: number) =>
    setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length));

  // The native dialog handles Escape, the focus trap and returning focus to the thumbnail.
  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  const control =
    "min-h-11 cursor-pointer rounded-lg px-3 font-semibold text-paper transition-colors hover:bg-line";

  return (
    <div className="shell pb-16 md:pb-20">
      <ul aria-label={t.maker.gallery} className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
        {photos.map((p, i) => (
          <li key={p.file}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`${t.maker.enlarge}: ${p[lang]}`}
              onClick={() => setIndex(i)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line transition-colors hover:border-soft"
            >
              <img
                src={`/maker/${p.file}-thumb.webp`}
                alt=""
                width={480}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover opacity-85 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={photo?.[lang]}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent text-soft backdrop:bg-ink/95"
      >
        {photo && (
          <figure className="w-[min(92vw,54rem)]">
            <img
              key={photo.file}
              src={`/maker/${photo.file}.webp`}
              alt={photo[lang]}
              width={photo.width}
              height={photo.height}
              className="mx-auto h-auto max-h-[76svh] w-auto max-w-full rounded-lg border border-wire"
            />
            <figcaption aria-live="polite" className="mt-4 text-center text-paper">
              {photo[lang]}
            </figcaption>
            <div className="mt-2 flex justify-center gap-1">
              <button type="button" className={control} onClick={() => move(-1)}>
                {t.maker.previous}
              </button>
              <button type="button" className={control} onClick={() => move(1)}>
                {t.maker.next}
              </button>
              <button type="button" className={control} onClick={() => dialog.current?.close()}>
                {t.nav.close}
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </div>
  );
}
